"use client"

import { useState, useEffect } from "react"
import { getBookDetails, getCoverFromWorkId, getAuthorDetails } from "../services/api"
import "../styles/BookDetailModal.css"

export default function BookDetailModal({ book, isOpen, onClose, onAddToLibrary, isInLibrary }) {
  const [bookDetails, setBookDetails] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (isOpen && book) {
      loadBookDetails()
    }
  }, [isOpen, book])

  const loadBookDetails = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Mengambil work key dari book 
      const workKey = book.key 
      const details = await getBookDetails(workKey)
      
      setBookDetails(details)
    } catch (err) {
      console.error("Failed to load book details:", err)
      setError("Failed to load book details")
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose()
    }
  }

  const coverUrl = bookDetails?.covers?.[0] 
    ? getCoverFromWorkId(bookDetails.covers[0]) 
    : book.cover_i 
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : null

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {loading && (
          <div className="modal-loading">
            <div className="spinner"></div>
            <p>Loading details...</p>
          </div>
        )}

        {error && (
          <div className="modal-error">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="modal-body">
            {/* Cover */}
            <div className="modal-cover-section">
              {coverUrl ? (
                <img 
                  src={coverUrl} 
                  alt={book.title}
                  className="modal-cover-image"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextElementSibling.style.display = 'flex'
                  }}
                />
              ) : null}
              <div 
                className="modal-cover-placeholder" 
                style={coverUrl ? { display: 'none' } : {}}
              >
                <p>No Cover</p>
              </div>

              {/* Button untuk melakukan aksi */}
              <button
                className={`modal-add-btn ${isInLibrary ? "added" : ""}`}
                onClick={() => onAddToLibrary(book)}
              >
                {isInLibrary ? "✓ In Library" : "+ Add to Library"}
              </button>
            </div>


            {/* Menampilkan informasi section */}
            <div className="modal-info-section">
              <h2 className="modal-title">{book.title}</h2>
              
              <div className="modal-meta">
                <p className="modal-author">
                  <strong>Author:</strong>{" "}
                  {Array.isArray(book.author_name) 
                    ? book.author_name.join(", ") 
                    : book.author_name || "Unknown"}
                </p>
                
                {book.first_publish_year && (
                  <p className="modal-year">
                    <strong>First Published:</strong> {book.first_publish_year}
                  </p>
                )}

                {bookDetails?.first_publish_date && (
                  <p className="modal-publish-date">
                    <strong>Published:</strong> {bookDetails.first_publish_date}
                  </p>
                )}
              </div>

              {/* Deskripsi */}
              {bookDetails?.description && (
                <div className="modal-section">
                  <h3>Description</h3>
                  <p className="modal-description">
                    {bookDetails.description}
                  </p>
                </div>
              )}

              {/* Subjek  */}
              {bookDetails?.subjects && bookDetails.subjects.length > 0 && (
                <div className="modal-section">
                  <h3>Subjects</h3>
                  <div className="modal-subjects">
                    {bookDetails.subjects.slice(0, 15).map((subject, index) => (
                      <span key={index} className="subject-tag">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Info */}
              <div className="modal-footer">
                <p className="modal-key">
                  <strong>Work ID:</strong> {book.key}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}