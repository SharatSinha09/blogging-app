# Blogging App (MERN) — Candidate 1 (Author Filtering)

## What it does
- Create blog posts (title, content, author).
- Validate inputs: title required, content min 20 chars, author required.
- List all posts, filter posts by author using a dropdown.
- Click post to view full content.
- Loading and error states on frontend.

## How to run locally

### Backend
1. `cd backend`
2. `npm install`
3. create `.env` with `MONGO_URI` and (optional) `PORT`
4. `npm run dev` (requires nodemon) or `npm start`

### Frontend
1. `cd frontend`
2. `npm install`
3. create `.env` with `VITE_API_BASE=http://localhost:5000`
4. `npm run dev` (Vite) — open http://localhost:3000

## Short answers (for assignment)
**What was the hardest part of this assignment?**  
Balancing a minimal clean UI while adding author-filtering + validation and ensuring good error handling across both backend and frontend.

**How did you debug an error?**  
Used console logs and network inspector. For backend used Postman/curl and added console.error for stack traces.

**What would you improve if you had more time?**  
Add authentication (authors can edit/delete posts), pagination, tests, and CI/CD.

