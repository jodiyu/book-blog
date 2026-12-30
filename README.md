![Nextjs](https://img.shields.io/badge/Nextjs-%23000000?style=for-the-badge&logo=nextdotjs)
![Typescript](https://img.shields.io/badge/Typescript-%233178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/TailwindCSS-%2306B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-%234169E1?style=for-the-badge&logo=postgresql&logoColor=white)

# Book Blog

A personal library of book covers, ratings, quotes, and reviews. Built with Next.js, React, TypeScript, Tailwind CSS, Neon Postgres, and Drizzle ORM. Book cover images are stored locally in `public/bookcovers/`.

## Run locally

1. Install dependencies with `npm install`.
2. Create `.env.local` and set `DATABASE_URL` to your Neon Postgres connection string.
3. Start the development server:

   ```sh
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). Development mode supports hot reload.

For a production run, build first and then start the production server:

```sh
npm run build
npm run start
```

`npm run build` creates the production build; `npm run start` serves that build and does not build it for you. Run `npm run db:migrate` to apply pending database migrations. When changing the database schema, run `npm run db:generate` to create a migration, then `npm run db:migrate` to apply it.

## Add books

1. Put each cover image in `public/bookcovers/`.
2. Add book objects to `src/scripts/books.seed.json` (or another JSON file):

   ```json
   [
     {
       "title": "The New Book",
       "author": "Author Name",
       "cover": "/bookcovers/The_New_Book.jpg",
       "genre": "Fiction",
       "rating": 4.5,
       "quote": "An optional quote",
       "review": "An optional review",
       "yearRead": 2025
     }
   ]
   ```

   Required fields: `title`, `author`, `cover`, `genre`, and `rating`. Ratings must be from 1 to 5 in half-star steps. `quote`, `review`, and `yearRead` are optional; `yearRead` must be a year from 1 to 9999 or `null`. Covers must use `/bookcovers/filename.jpg` and exist in `public/bookcovers/`.

3. Seed the database:

   ```sh
   npm run seed-books
   ```

   To seed a different JSON file, pass its path after `--`:

   ```sh
   npm run seed-books -- path/to/books.json
   ```

The script validates the JSON and cover files, inserts books in batches, and skips titles already in the database (case-insensitive), including duplicates in the input. It requires `DATABASE_URL`.

## Data and behavior

The `books` table contains:

| Field | Required | Description |
| --- | --- | --- |
| `id` | Yes | Database-generated primary key; determines display order |
| `title` | Yes | Book title |
| `author` | Yes | Author name |
| `cover` | Yes | Path to the local cover image |
| `genre` | Yes | Genre |
| `rating` | Yes | Rating from 1 to 5 |
| `quote` | No | Selected passage |
| `review` | No | Review text |
| `year_read` | No | Year read |

The API sorts books by ascending `id`, so books appear in insertion order. The year menu lists available `yearRead` values newest first; selecting a year filters the books without changing their order.

The library divides the ordered books into rows based on screen width: 2 books per row on narrow screens, then 5, 6, 7, or 8 at wider breakpoints. It chunks the full book list into as many rows as needed, so the number of rows grows with the library. Each unfiltered row scrolls as a repeating horizontal marquee, alternating direction between rows. Hovering a row, opening a book, or using the play/pause control pauses the motion. Filtering by year shows a stationary, wrapped layout instead.
