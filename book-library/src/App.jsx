"use client"

import { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import DetailPage from "./pages/DetailPage"
import "./App.css"

function App() {
  const [readingList, setReadingList] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem("readingList")
    if (saved) {
      setReadingList(JSON.parse(saved))
    }
  }, [])

  const handleAddToReadingList = (book) => {
    const exists = readingList.some((item) => item.key === book.key)

    if (exists) {
      setReadingList(readingList.filter((item) => item.key !== book.key))
    } else {
      setReadingList([...readingList, book])
    }
  }

  return (
    <Router>
      <div className="app">
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/book/:bookId"
              element={<DetailPage onAddToReadingList={handleAddToReadingList} readingList={readingList} />}
            />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>&copy; Ebentua Philippus Limbong | Pemrograman WEB</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
