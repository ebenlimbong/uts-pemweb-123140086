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

export const getCoverFromWorkId = (coverId, size = "L") => {
  if (!coverId) return null
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
}

// Book Detail 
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

// Pencarian berdasarkan author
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

export const getBooksBySubject = async (subject) => {
  try {
    const response = await fetch(`${BASE_URL}/subjects/${subject.toLowerCase()}.json?limit=20`)
    if (!response.ok) throw new Error("Failed to fetch books by subject")

    const data = await response.json()

    const transformedWorks = (data.works || []).map((work) => ({
      key: work.key,
      title: work.title,
      author_name: work.authors ? work.authors.map((a) => a.name) : ["Unknown Author"],
      first_publish_year: work.first_publish_year,
      cover_i: work.cover_id,
      isbn: null,
    }))

    return transformedWorks
  } catch (error) {
    console.error("Subject error:", error)
    throw error
  }
}


export const getDefaultBooks = async () => {
  try {
    const subjects = ["fiction", "science", "history"]
    const allBooks = []

    for (const subject of subjects) {
      const response = await fetch(`https://openlibrary.org/subjects/${subject}.json?limit=5`)
      if (response.ok) {
        const data = await response.json()
        const works = (data.works || []).map((work) => ({
          author_name: work.authors ? work.authors.map((a) => a.name) : ["Unknown Author"],
          key: work.key,
          title: work.title,
          first_publish_year: work.first_publish_year,
          cover_i: work.cover_id,
          isbn: null,
        }))
        allBooks.push(...works)
      }
    }


    return allBooks.sort(() => Math.random() - 0.5).slice(0, 8)
  } catch (error) {
    console.error("Failed to get default books:", error)
    return []
  }
}