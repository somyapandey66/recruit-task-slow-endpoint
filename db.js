// Simulated database layer. Each call has an artificial delay to stand in
// for a real network round-trip to a database, so the timing behavior of
// the /api/authors-with-posts endpoint is realistic even without a real DB.

const QUERY_LATENCY_MS = 15

const authors = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  name: `Author ${i + 1}`,
  bio: `Author ${i + 1} writes about topic ${(i % 7) + 1}.`,
}))

const posts = []
let postId = 1
for (const author of authors) {
  const postCount = 3 + (author.id % 5)
  for (let j = 0; j < postCount; j++) {
    posts.push({
      id: postId++,
      authorId: author.id,
      title: `Post ${j + 1} by ${author.name}`,
      views: Math.floor(Math.random() * 1000),
    })
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function getAuthors() {
  await delay(QUERY_LATENCY_MS)
  return authors
}

async function getPostsByAuthorId(authorId) {
  await delay(QUERY_LATENCY_MS)
  return posts.filter((p) => p.authorId === authorId)
}

async function getPostsByAuthorIds(authorIds) {
  await delay(QUERY_LATENCY_MS)
  const idSet = new Set(authorIds)
  return posts.filter((p) => idSet.has(p.authorId))
}

module.exports = { getAuthors, getPostsByAuthorId, getPostsByAuthorIds }
