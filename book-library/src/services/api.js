const BASE_URL = "https://openlibrary.org"

export const searchBooks = async (query, searchType = "title") => {
  try {
    const params = new URLSearchParams()
    if (searchType === "title") {
      params.append("title", query)
    } else if (searchType === "author") {
      params.append("author", query)
    }
    params.append("limit", "20")

    const response = await fetch(`${BASE_URL}/search.json?${params}`)
    if (!response.ok) throw new Error("Failed to fetch books")

    const data = await response.json()

    const transformedDocs = (data.docs || []).map((doc) => ({
      ...doc,
      author_name: doc.author_name || ["Unknown Author"],
      cover_i: doc.cover_i || null,
      isbn: doc.isbn ? doc.isbn[0] : null,
    }))

    return transformedDocs
  } catch (error) {
    console.error("Search error:", error)
    throw error
  }
}

export const getCoverUrl = (book, size = "M") => {
  if (!book) return null

//   Menggunakan ISBN 
  if (book.isbn) {
    return `https://covers.openlibrary.org/b/isbn/${book.isbn}-${size}.jpg`
  }

  if (book.cover_i) {
    return `https://covers.openlibrary.org/b/id/${book.cover_i}-${size}.jpg`
  }

  return null
}

export const getBookDetails = async (workKey) => {
  try {
    const cleanKey = workKey.startsWith('/works/') 
      ? workKey.replace('/works/', '') 
      : workKey.replace('works/', '')
    
    const response = await fetch(`${BASE_URL}/works/${cleanKey}.json`)
    if (!response.ok) throw new Error("Failed to fetch book details")

    const data = await response.json()
    
    const description = typeof data.description === 'string' 
      ? data.description 
      : data.description?.value || 'No description available'
    
    return {
      title: data.title || 'Unknown Title',
      description: description,
      subjects: data.subjects || [],
      authors: data.authors || [],
      first_publish_date: data.first_publish_date,
      covers: data.covers || [],
      key: data.key
    }
  } catch (error) {
    console.error("Details error:", error)
    throw error
  }
}

export const getAuthorDetails = async (authorKey) => {
  try {
    const cleanKey = authorKey.replace('/authors/', '')
    const response = await fetch(`${BASE_URL}/authors/${cleanKey}.json`)
    if (!response.ok) return null

    const data = await response.json()
    return {
      name: data.name,
      bio: typeof data.bio === 'string' ? data.bio : data.bio?.value,
      birth_date: data.birth_date,
      photos: data.photos || []
    }
  } catch (error) {
    console.error("Author details error:", error)
    return null
  }
}