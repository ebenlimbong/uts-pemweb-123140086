import BookDetail from "../components/BookDetail"

export default function DetailPage({ onAddToReadingList, readingList }) {
  return <BookDetail onAddToReadingList={onAddToReadingList} readingList={readingList} />
}
