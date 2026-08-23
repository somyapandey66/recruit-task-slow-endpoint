# Slow Endpoint (Starter)

A small, working API with one endpoint that's deliberately slow: `GET /api/authors-with-posts`, which returns a list of authors along with their posts.

Profile it, find the actual cause, fix it, and write down the before and after numbers (the response already includes a `durationMs` field to make this easy).

## Running locally

```
npm install
npm start
```

The server runs on `http://localhost:3001` by default. Try:

```
curl http://localhost:3001/api/authors-with-posts
```

## Notes

- `db.js` simulates a database layer with a small artificial delay per call, standing in for a real network round-trip. You don't need to set up an actual database for this task.
- No authentication is required for this starter.
