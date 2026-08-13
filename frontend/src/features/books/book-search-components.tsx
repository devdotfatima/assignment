import { type MouseEvent, useState } from "react"
import StarIcon from "lucide-react/dist/esm/icons/star.js"

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Skeleton } from "@/components/ui/skeleton"
import type { Book } from "@/features/books/book-search-data"
import { cn } from "@/lib/utils"

interface BookCardProps {
  book: Book
  priority?: boolean
}

interface BookCoverProps extends BookCardProps {
  className?: string
}

function BookCover({ book, priority = false, className }: BookCoverProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={cn(
        "relative aspect-2/3 overflow-hidden rounded-md bg-muted shadow-[0_12px_24px_-12px_rgba(26,38,31,0.45)] transition-transform duration-300 group-hover:-translate-y-1",
        className,
      )}
    >
      <div className="absolute inset-0 flex flex-col justify-between bg-muted p-4 text-foreground">
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
          No cover available
        </span>
        <span className="text-sm font-medium leading-snug">{book.title}</span>
      </div>
      {book.coverUrl && !failed ? (
        <img
          src={book.coverUrl}
          alt={`Cover of ${book.title}`}
          className="relative size-full object-cover"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
        />
      ) : null}
    </div>
  )
}

function BookRating({ book }: { book: Book }) {
  if (book.rating === null) {
    return <span className="text-xs text-muted-foreground">No rating yet</span>
  }

  const roundedRating = Math.round(book.rating)

  return (
    <div
      className="flex items-center gap-2"
      aria-label={`${book.rating.toFixed(2)} out of 5 stars`}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <StarIcon
            key={index}
            className={cn(
              "size-3.5",
              index < roundedRating
                ? "fill-current text-rating"
                : "fill-current text-muted",
            )}
          />
        ))}
      </span>
      <span className="text-xs tabular-nums text-muted-foreground">
        {book.rating.toFixed(2)}
      </span>
    </div>
  )
}

export function BookCard({ book, priority = false }: BookCardProps) {
  const byline = book.authors.length > 0 ? book.authors.join(", ") : "Unknown author"

  return (
    <article className="group min-w-0">
      <BookCover book={book} priority={priority} />
      <div className="mt-4 flex flex-col gap-1.5">
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-[1.25] tracking-[-0.01em] text-foreground">
          {book.title}
        </h3>
        <p className="truncate text-sm text-muted-foreground">{byline}</p>
        <p className="text-sm tabular-nums text-muted-foreground">
          {book.firstPublicationYear ?? "Year unknown"}
        </p>
        <div className="pt-0.5">
          <BookRating book={book} />
        </div>
      </div>
    </article>
  )
}

export function BookListItem({ book, priority = false }: BookCardProps) {
  const byline = book.authors.length > 0 ? book.authors.join(", ") : "Unknown author"

  return (
    <article className="group flex min-w-0 gap-4 border-b py-5 first:pt-0 last:border-b-0 sm:gap-6">
      <BookCover
        book={book}
        priority={priority}
        className="w-20 shrink-0 sm:w-24"
      />
      <div className="flex min-w-0 flex-1 flex-col py-1 sm:py-2">
        <h3 className="text-base font-semibold leading-snug tracking-[-0.01em] text-foreground sm:text-lg">
          {book.title}
        </h3>
        <p className="mt-1 truncate text-sm text-muted-foreground">{byline}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="tabular-nums">
            {book.firstPublicationYear ?? "Year unknown"}
          </span>
          {book.isbn ? <span className="tabular-nums">ISBN {book.isbn}</span> : null}
        </div>
        <div className="mt-auto pt-3">
          <BookRating book={book} />
        </div>
      </div>
    </article>
  )
}

const SKELETON_BOOKS = Array.from({ length: 10 }, (_, index) => index)

export function BookGridSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-x-5 gap-y-11 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-10 xl:grid-cols-[repeat(5,minmax(0,190px))] xl:justify-between xl:gap-x-0 xl:px-7"
      aria-label="Loading books"
      role="status"
    >
      {SKELETON_BOOKS.map((item) => (
        <div key={item} className="flex min-w-0 flex-col gap-3">
          <Skeleton className="aspect-[2/3] w-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-3.5 w-3/5" />
            <Skeleton className="h-3.5 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function BookListSkeleton() {
  return (
    <div aria-label="Loading books" role="status">
      {SKELETON_BOOKS.map((item) => (
        <div
          key={item}
          className="flex gap-4 border-b py-5 first:pt-0 last:border-b-0 sm:gap-6"
        >
          <Skeleton className="aspect-2/3 w-20 shrink-0 sm:w-24" />
          <div className="flex flex-1 flex-col gap-3 py-1 sm:py-2">
            <Skeleton className="h-5 w-4/5 max-w-xl" />
            <Skeleton className="h-4 w-2/5 max-w-sm" />
            <Skeleton className="h-4 w-1/4 max-w-48" />
            <Skeleton className="mt-auto h-4 w-32" />
          </div>
        </div>
      ))}
    </div>
  )
}

interface BookPaginationProps {
  page: number
  totalPages: number
  disabled?: boolean
  onPageChange: (page: number) => void
}

export function BookPagination({
  page,
  totalPages,
  disabled = false,
  onPageChange,
}: BookPaginationProps) {
  function handlePageClick(event: MouseEvent<HTMLAnchorElement>, nextPage: number) {
    event.preventDefault()
    if (!disabled && nextPage !== page && nextPage >= 1 && nextPage <= totalPages) {
      onPageChange(nextPage)
    }
  }

  const previousDisabled = disabled || page <= 1
  const nextDisabled = disabled || page >= totalPages

  return (
    <Pagination className="mt-14">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#book-results"
            aria-disabled={previousDisabled}
            tabIndex={previousDisabled ? -1 : undefined}
            className={cn(previousDisabled && "pointer-events-none opacity-50")}
            onClick={(event) => handlePageClick(event, page - 1)}
          />
        </PaginationItem>

        <PaginationItem>
          <span className="px-3 text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
        </PaginationItem>

        <PaginationItem>
          <PaginationNext
            href="#book-results"
            aria-disabled={nextDisabled}
            tabIndex={nextDisabled ? -1 : undefined}
            className={cn(nextDisabled && "pointer-events-none opacity-50")}
            onClick={(event) => handlePageClick(event, page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
