# Firestore

Firestore is a cloud hosted document database

## Why do we need a database?

- Store information somewhere
  - Persisting state
  - Centralized location

## What kinds of databases are there?

### SQL / Relational

- Structured Query Language
- Data is stored in tables
- Tables are related to each other
- Enforced structure
- Little duplication of data - normalized data (when done well)
- Complex relationships, complex queries (very complex queries take longer)
- More likely to be used by larger organizations, on bigger projects, or any time data **integrity** is important

### Document / NoSQL

- Very similar in structure to JSON
  - Easy to work with for JS developers
- No enforced structure
  - We can create a document with any shape (whatever fields/properties we like)
  - You can move quickly
  - If you want to enforce a structure you can do it at the **app** level
  - Useful if you have lots of optional fields
- High levels of duplication (denormalised)
- Simple queries with very fast lookups
- Popular with startups, small scale projects, tightly scoped features
- Great for some usecases (live chat, dashboards, simple state persistence)

### Why firestore in particular?

- It's similar to what we know (JSON like structure)
- Popular
- Free
- Looks good on resume
- Works well with React (good SDK)
- Suitable for live data
  - Subscription API much easier to use than websockets
  - Real time updating dashboard
  - Chat

### CRUD

Create Read Update Delete
