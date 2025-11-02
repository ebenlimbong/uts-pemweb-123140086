"use client"

import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import SearchForm from "../components/SearchForm"
import BookGrid from "../components/BookGrid"
import ReadingList from "../components/ReadingList"
import FilterCategory from "../components/FilterCategory"
import BookDetailModal from "../components/BookDetailModal"
import { searchBooks, getBooksBySubject, getDefaultBooks } from "../services/api"
import "../styles/Home.css"

export default function Home() {
  const [books, setBooks] = useState([])
  const [myLibrary, setMyLibrary] = useState(() => {
    const savedLibrary = localStorage.getItem("myLibrary")
    if (savedLibrary) {
      try {
        return JSON.parse(savedLibrary)
      } catch (e) {
        console.error("Failed to parse myLibrary:", e)
        return []
      }
    }
    return []
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [defaultBooks, setDefaultBooks] = useState([])
  const [currentCategory, setCurrentCategory] = useState(null)
  
  const [selectedBook, setSelectedBook] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const loadDefaultBooks = async () => {
      try {
        const books = await getDefaultBooks()
        setDefaultBooks(books)
      } catch (err) {
        console.error("Failed to load default books:", err)
      }
    }
    loadDefaultBooks()
    setIsInitialized(true)
  }, [])

  // save ke local storage 
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("myLibrary", JSON.stringify(myLibrary))
    }
  }, [myLibrary, isInitialized])

  useEffect(() => {
    if (activeTab !== "dashboard" && activeTab !== "category") {
      setBooks([])
      setCurrentCategory(null)
    }
  }, [activeTab])

  const handleSearch = async ({ query, searchType, year }) => {
    if (!query.trim()) {
      setError("Please enter a search query")
      return
    }

    try {
      setLoading(true)
      setError(null)
      setCurrentCategory(null)
      
      const results = await searchBooks(query, searchType)

      let filtered = results
      if (year) {
        filtered = results.filter((book) => 
          book.first_publish_year && book.first_publish_year.toString() === year
        )
      }

      setBooks(filtered)
    } catch (err) {
      setError("Failed to search books. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleFilter = async (category) => {
    if (!category) {
      setBooks([])
      setCurrentCategory(null)
      return
    }

    try {
      setLoading(true)
      setError(null)
      setCurrentCategory(category)
      
      const results = await getBooksBySubject(category)
      setBooks(results)
      
      if (activeTab !== "category") {
        setActiveTab("dashboard")
      }
    } catch (err) {
      setError("Failed to filter books. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToMyLibrary = (book) => {
    const exists = myLibrary.some((item) => item.key === book.key)

    if (exists) {
      setMyLibrary(myLibrary.filter((item) => item.key !== book.key))
    } else {
      setMyLibrary([...myLibrary, book])
    }
  }

  const handleRemoveFromMyLibrary = (bookKey) => {
    setMyLibrary(myLibrary.filter((item) => item.key !== bookKey))
  }

  const handleViewDetails = (book) => {
    setSelectedBook(book)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedBook(null)
  }

  // Cek jika buku sudah di library
  const isBookInLibrary = (book) => {
    return myLibrary.some((item) => item.key === book.key)
  }

  return (
    <div className="home-layout">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="main-content">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="dashboard-section">
            <div className="dashboard-header">
              <div className="header-content">
                <h1>Discover Book</h1>
                <p className="subtitle">Cari buku yang ingin anda baca</p>
              </div>
            </div>

            <div className="search-container">
              <SearchForm onSearch={handleSearch} isLoading={loading} />
              <FilterCategory onFilter={handleFilter} isLoading={loading} />
            </div>

            {error && (
              <div className="error-message">
                <span className="error-icon"></span>
                {error}
              </div>
            )}

            {loading && (
              <div className="loading">
                <div className="spinner"></div>
                <p>Loading books...</p>
              </div>
            )}

            {/* hasil dari search result */}
            {books.length > 0 && !loading && (
              <div className="results-section">
                <div className="results-header">
                  <h2>
                    {currentCategory 
                      ? `${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)} Books`
                      : 'Search Results'
                    }
                  </h2>
                  <span className="results-count">{books.length} books found</span>
                </div>
                <BookGrid
                  books={books}
                  onAddToMyLibrary={handleAddToMyLibrary}
                  onViewDetails={handleViewDetails}
                  myLibrary={myLibrary}
                />
              </div>
            )}

            {/* menampilkan default ketika pengguna belum mencari  */}
            {books.length === 0 && !loading && !currentCategory && (
              <div className="default-books-section">
                <div className="section-header">
                  <h2>Book Recommendations</h2>
                  <button className="view-all-btn">View all</button>
                </div>
                <BookGrid
                  books={defaultBooks}
                  onAddToMyLibrary={handleAddToMyLibrary}
                  onViewDetails={handleViewDetails}
                  myLibrary={myLibrary}
                />
              </div>
            )}

            {/* pesan ketika tidak ada hasil yang ditemukan  */}
            {books.length === 0 && !loading && currentCategory && (
              <div className="no-results">
                <div className="no-results-icon"></div>
                <h3>No books found</h3>
                <p>Try a different category or search term</p>
              </div>
            )}
          </div>
        )}

        {/* Library */}
        {activeTab === "mylibrary" && (
          <div className="tab-content">
            <div className="tab-header">
              <h1>My Library</h1>
              <p className="subtitle">Buku yang ingin anda baca</p>
            </div>
            <ReadingList 
              books={myLibrary} 
              onRemove={handleRemoveFromMyLibrary}
              onViewDetails={handleViewDetails}
            />
          </div>
        )}

        {/* Kategori */}
        {activeTab === "category" && (
          <div className="tab-content">
            <div className="tab-header">
              <h1>Cari Kategori</h1>
              <p className="subtitle">Cari buku berdasarkan subject</p>
            </div>
            
            <FilterCategory onFilter={handleFilter} isLoading={loading} />
            
            {loading && (
              <div className="loading">
                <div className="spinner"></div>
                <p>Loading books...</p>
              </div>
            )}
            
            {books.length > 0 && !loading && (
              <div className="results-section">
                <div className="results-header">
                  <h2>
                    {currentCategory 
                      ? `${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)} Books`
                      : 'Category Results'
                    }
                  </h2>
                  <span className="results-count">{books.length} books</span>
                </div>
                <BookGrid
                  books={books}
                  onAddToMyLibrary={handleAddToMyLibrary}
                  onViewDetails={handleViewDetails}
                  myLibrary={myLibrary}
                />
              </div>
            )}

            {books.length === 0 && !loading && currentCategory && (
              <div className="no-results">
                <div className="no-results-icon"></div>
                <h3>No books found in this category</h3>
                <p>Try selecting a different category</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Menampilkan modal  */}
      <BookDetailModal
        book={selectedBook}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAddToLibrary={handleAddToMyLibrary}
        isInLibrary={selectedBook ? isBookInLibrary(selectedBook) : false}
      />
    </div>
  )
}