![Nextjs](https://img.shields.io/badge/Nextjs-%23000000?style=for-the-badge&logo=nextdotjs)
![Typescript](https://img.shields.io/badge/Typescript-%233178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/TailwindCSS-%2306B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-%234169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-%2361DAFB.svg?style=for-the-badge&logo=react&logoColor=black)

Just for fun!

Book blog platform built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

---

## Tech Stack
- **Frontend**: Next.js, React, TypeScript, TailwindCSS, shadcn/ui
- **Database**: Neon Postgres with Drizzle ORM
- **Storage**: Local static files in `public/bookcovers/`
- **Hosting**: Deployed on Vercel

## Project Structure
```plaintext
├── app
│   ├── about
|   └── api         -> API routes
│       
├── components      -> Reusable UI components
├── db              -> Drizzle ORM schema & migrations
├── lib
├── scripts         -> Seed functions
```

## Bulk adding books
1. Add each cover image to `public/bookcovers/`.
2. Add book objects to `src/scripts/books.seed.json`:
   ```json
   [
     {
       "title": "The New Book",
       "author": "Author Name",
       "cover": "/bookcovers/The_New_Book.jpg",
       "genre": "Fiction",
       "rating": 4.5,
       "quote": "An optional quote",
       "review": "An optional review"
     }
   ]
   ```
   Required fields are `title`, `author`, `cover`, `genre`, and `rating`. Ratings must use half-star increments from 1 to 5; `quote` and `review` are optional.
3. Run `npm run seed-books`. To use another JSON file, run `npm run seed-books -- path/to/books.json`.

The script validates every row and confirms each cover exists before writing. It inserts books in batches and skips titles already in the database (case-insensitive), so it can be safely rerun.
