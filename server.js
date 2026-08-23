const express = require('express')
const { getAuthors, getPostsByAuthorId } = require('./db')

const app = express()
const PORT = process.env.PORT || 3001

// GET /api/authors-with-posts
// Returns every author along with their posts. This endpoint is deliberately
// slow: fix it, then write down the before and after timing numbers.
app.get('/api/authors-with-posts', async (req, res) => {
  const start = Date.now()

  const authors = await getAuthors()

  const result = []
  for (const author of authors) {
    const authorPosts = await getPostsByAuthorId(author.id)
    result.push({ ...author, posts: authorPosts })
  }

  const durationMs = Date.now() - start
  res.json({ durationMs, authors: result })
})

app.get('/', (req, res) => {
  res.send('Slow endpoint starter API. Try GET /api/authors-with-posts')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
