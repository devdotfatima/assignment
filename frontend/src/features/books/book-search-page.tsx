import {
  type ChangeEvent,
  type FormEvent,
  useState,
} from "react"
import { useQuery } from "@tanstack/react-query"
import { SearchIcon, BookOpenIcon, CircleAlertIcon, Grid2X2Icon, ListIcon } from "lucide-react"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  BookCard,
  BookGridSkeleton,
  BookListItem,
  BookListSkeleton,
  BookPagination,
} from "@/features/books/book-search-components"
import {
  searchBooks,
} from "@/features/books/book-search-data"

const BOOKS_PER_PAGE = 10
const SEARCH_CACHE_DURATION = 5 * 60 * 1000
type BookView = "grid" | "list"

export function BookSearchPage() {
  const [query, setQuery] = useState("harry")
  const [view, setView] = useState<BookView>("grid")
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState("harry")
  const {
    data: results,
    error,
    isFetching: loading,
    refetch,
  } = useQuery({
    queryKey: ["book-search", query, page, BOOKS_PER_PAGE],
    queryFn: ({ signal }) => searchBooks(query, page, BOOKS_PER_PAGE, signal),
    enabled: Boolean(query),
    staleTime: SEARCH_CACHE_DURATION,
    retry: false,
  })

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchInput(event.target.value)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedInput = searchInput.trim()
    if (trimmedInput) {
      setQuery(trimmedInput)
      setPage(1)
    }
  }

  function handlePageChange(nextPage: number) {
    setPage(nextPage)
  }

  const totalPages = results
    ? Math.max(1, Math.ceil(results.pagination.total / results.pagination.limit))
    : 1

  return (
    <div className="min-h-screen bg-background">
      <header>
        <div className="flex h-16 items-center px-5 sm:px-8 lg:px-20">
          <span className="text-sm font-semibold tracking-[-0.01em] text-foreground">
            Book search
          </span>
        </div>
        <Separator />
      </header>

      <main>
        <section className="mx-auto max-w-[1380px] px-5 pb-12 pt-10 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h1 className="font-display text-[2.65rem] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl">
              Find your next great read
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              Search by title, author, or ISBN.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 w-full max-w-[610px]">
              <Field orientation="horizontal" className="items-stretch gap-2.5">
                <label htmlFor="book-search" className="sr-only">
                  Search by title, author, or ISBN
                </label>
                <Input
                  id="book-search"
                  type="search"
                  value={searchInput}
                  onChange={handleInputChange}
                  placeholder="Try “The Hobbit” or 9780439708180"
                  autoComplete="off"
                  className="h-12 flex-1 px-4 shadow-xs"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="h-12 px-6 sm:px-8"
                  disabled={!searchInput.trim()}
                >
                  <SearchIcon data-icon="inline-start" className="sm:hidden" />
                  <span className="hidden sm:inline">Search</span>
                  <span className="sr-only sm:hidden">Search</span>
                </Button>
              </Field>
            </form>
          </div>
        </section>

        <section
          id="book-results"
          className="mx-auto scroll-mt-6 max-w-[1380px] px-5 pb-20 sm:px-8 lg:px-12"
        >
          <div className="mb-7 flex items-end justify-between gap-6 sm:mb-8">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-5 gap-y-1.5">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
                {query ? `Results for “${query}”` : "Books to explore"}
              </h2>
              {results ? (
                <span className="text-sm tabular-nums text-muted-foreground">
                  {results.pagination.total.toLocaleString()} books
                </span>
              ) : null}
            </div>
            <ToggleGroup
              type="single"
              value={view}
              onValueChange={(value) => {
                if (value === "grid" || value === "list") setView(value)
              }}
              variant="outline"
              spacing={0}
              aria-label="Choose book layout"
              className="shrink-0"
            >
              <ToggleGroupItem value="grid" aria-label="Grid view">
                <Grid2X2Icon aria-hidden="true" />
                <span className="hidden sm:inline">Grid</span>
              </ToggleGroupItem>
              <ToggleGroupItem value="list" aria-label="List view">
                <ListIcon aria-hidden="true" />
                <span className="hidden sm:inline">List</span>
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {loading ? (
            view === "grid" ? <BookGridSkeleton /> : <BookListSkeleton />
          ) : null}

          {error ? (
            <Alert variant="destructive" className="mx-auto max-w-2xl">
              <CircleAlertIcon />
              <AlertTitle>We couldn’t load the books</AlertTitle>
              <AlertDescription>{error.message}</AlertDescription>
              <AlertAction>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => void refetch()}
                >
                  Try again
                </Button>
              </AlertAction>
            </Alert>
          ) : null}

          {results && results.books.length === 0 ? (
            <Empty className="min-h-80 border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <BookOpenIcon />
                </EmptyMedia>
                <EmptyTitle>No books found</EmptyTitle>
                <EmptyDescription>
                  {query
                    ? "Try another title, author, or ISBN."
                    : "No books are available to explore right now."}
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : null}

          {results && results.books.length > 0 ? (
            <>
              {view === "grid" ? (
                <div
                  className="grid grid-cols-2 gap-x-5 gap-y-11 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-10 xl:grid-cols-[repeat(5,minmax(0,190px))] xl:justify-between xl:gap-x-0 xl:px-7"
                  aria-busy={loading}
                  aria-label="Books in grid view"
                >
                  {results.books.map((book, index) => (
                    <BookCard key={book.id} book={book} priority={index < 5} />
                  ))}
                </div>
              ) : (
                <div
                  className="mx-auto max-w-4xl"
                  aria-busy={loading}
                  aria-label="Books in list view"
                >
                  {results.books.map((book, index) => (
                    <BookListItem key={book.id} book={book} priority={index < 3} />
                  ))}
                </div>
              )}

              {totalPages > 1 ? (
                <BookPagination
                  page={page}
                  totalPages={totalPages}
                  disabled={loading}
                  onPageChange={handlePageChange}
                />
              ) : null}
            </>
          ) : null}
        </section>
      </main>

      <footer>
        <Separator />
        <p className="px-5 py-5 text-center text-sm text-muted-foreground">
          Book data from Open Library and Google Books.
        </p>
      </footer>
    </div>
  )
}
