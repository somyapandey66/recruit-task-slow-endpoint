# Slow Endpoint Optimization

A small Node.js API optimization task focused on identifying and fixing
an N+1 query problem in the `GET /api/authors-with-posts` endpoint.

## Problem

The original endpoint fetched authors first and then made a separate
database query for every author to retrieve their posts.

With 60 authors, this resulted in:

- 1 query to fetch authors
- 60 individual queries to fetch posts
- 61 database calls in total

The database layer simulates latency for each query, making the
performance impact visible.

## Root Cause

The main bottleneck was the sequential call to:

`getPostsByAuthorId(author.id)`

inside a loop.

This created an N+1 query pattern and caused unnecessary database
round trips.

## Solution

The endpoint was changed to use the existing bulk query:

`getPostsByAuthorIds(authorIds)`

All author IDs are collected first, and the posts are fetched in a
single query.

The posts are then grouped by `authorId` using a JavaScript `Map`
and attached to the correct author.

This keeps the API response structure unchanged while significantly
reducing the number of database calls.

## Performance Results

| Version | Average Response Time |
|---------|-----------------------:|
| Before optimization | 1182 ms |
| After optimization | 43.8 ms |

### Improvement

The response time was reduced by approximately **96.3%**.

Database calls were reduced from **61 to 2**.

## Verification

The optimized endpoint continues to return the authors together with
their associated posts, preserving the original response structure.

## Running Locally

```bash
npm install
npm start