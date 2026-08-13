import { Navigate, Route, Routes } from "react-router-dom"

import { BookSearchPage } from "@/features/books/book-search-page"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<BookSearchPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
