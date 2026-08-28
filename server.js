const express = require('express')
const { getAuthors, getPostsByAuthorIds} = require('./db')

const app = express()
const PORT = process.env.PORT || 3001

// GET /api/authors-with-posts
// Returns every author along with their posts. This endpoint is deliberately
// slow: fix it, then write down the before and after timing numbers.
app.get('/api/authors-with-posts', async (req, res) => {
  const start = Date.now()

  const authors = await getAuthors()

  const authorIds = authors.map(author => author.id)

const posts = await getPostsByAuthorIds(authorIds)

const postsByAuthor = new Map()

for (const post of posts) {
  if (!postsByAuthor.has(post.authorId)) {
    postsByAuthor.set(post.authorId, [])
  }

  postsByAuthor.get(post.authorId).push(post)
}

const result = authors.map(author => ({
  ...author,
  posts: postsByAuthor.get(author.id) || []
}))

  const durationMs = Date.now() - start
  res.json({ durationMs, authors: result })
})

app.get('/', (req, res) => {
  res.send('Slow endpoint starter API. Try GET /api/authors-with-posts')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
