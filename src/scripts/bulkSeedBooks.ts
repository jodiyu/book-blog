import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { sql } from 'drizzle-orm';
import { db } from '../db';
import { books } from '../db/schema';

type BookSeed = {
  title: string;
  author: string;
  cover: string;
  genre: string;
  rating: number;
  quote?: string | null;
  review?: string | null;
  yearRead?: number | null;
};

const requiredFields = ['title', 'author', 'cover', 'genre', 'rating'];
const optionalFields = ['quote', 'review', 'yearRead'];
const batchSize = 100;

function parseBook(value: unknown, index: number): BookSeed {
  const row = `Book at index ${index}`;
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`${row} must be a JSON object.`);
  }

  const entry = value as Record<string, unknown>;
  const allowedFields = new Set([...requiredFields, ...optionalFields]);
  const unknownFields = Object.keys(entry).filter((key) => !allowedFields.has(key));
  if (unknownFields.length > 0) {
    throw new Error(`${row} has unsupported field(s): ${unknownFields.join(', ')}.`);
  }

  for (const field of requiredFields) {
    if (!(field in entry)) {
      throw new Error(`${row} is missing required field "${field}".`);
    }
  }

  const requiredTextFields = ['title', 'author', 'cover', 'genre'] as const;
  for (const field of requiredTextFields) {
    if (typeof entry[field] !== 'string' || entry[field].trim().length === 0) {
      throw new Error(`${row} field "${field}" must be a non-empty string.`);
    }
  }

  for (const field of optionalFields) {
    const optionalValue = entry[field];
    if (field === 'yearRead') {
      if (optionalValue !== undefined && optionalValue !== null &&
        (typeof optionalValue !== 'number' || !Number.isInteger(optionalValue) || optionalValue < 1 || optionalValue > 9999)) {
        throw new Error(`${row} field "yearRead" must be a year from 1 to 9999 or null.`);
      }
    } else if (optionalValue !== undefined && optionalValue !== null && typeof optionalValue !== 'string') {
      throw new Error(`${row} field "${field}" must be a string or null.`);
    }
  }

  const rating = entry.rating;
  if (
    typeof rating !== 'number' ||
    !Number.isFinite(rating) ||
    rating < 1 ||
    rating > 5 ||
    !Number.isInteger(rating * 2)
  ) {
    throw new Error(`${row} field "rating" must be 1, 1.5, 2, ..., or 5.`);
  }

  const cover = (entry.cover as string).trim();
  if (!/^\/bookcovers\/[^/\\]+$/.test(cover)) {
    throw new Error(`${row} field "cover" must look like "/bookcovers/filename.jpg".`);
  }
  const coverFile = resolve(process.cwd(), 'public', cover.slice(1));
  if (!existsSync(coverFile)) {
    throw new Error(`${row} cover image does not exist: ${coverFile}`);
  }

  return {
    title: (entry.title as string).trim(),
    author: (entry.author as string).trim(),
    cover,
    genre: (entry.genre as string).trim(),
    rating,
    ...(entry.quote !== undefined ? { quote: entry.quote as string | null } : {}),
    ...(entry.review !== undefined ? { review: entry.review as string | null } : {}),
    ...(entry.yearRead !== undefined ? { yearRead: entry.yearRead as number | null } : {}),
  };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length > 1) {
    throw new Error('Usage: npm run seed-books -- [path-to-json-file]');
  }

  const seedPath = resolve(process.cwd(), args[0] ?? 'src/scripts/books.seed.json');
  if (!existsSync(seedPath)) {
    throw new Error(`Seed file not found: ${seedPath}`);
  }

  const contents = await readFile(seedPath, 'utf8');
  let parsed: unknown;
  try {
    parsed = JSON.parse(contents);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`Invalid JSON in ${seedPath}: ${detail}`);
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error(`${seedPath} must contain a non-empty JSON array of books.`);
  }

  const seedBooks = parsed.map((entry, index) => parseBook(entry, index + 1));
  const existingBooks = await db.select({ title: books.title }).from(books);
  const knownTitles = new Set(existingBooks.map(({ title }) => title.trim().toLowerCase()));
  const newBooks: BookSeed[] = [];
  let skipped = 0;

  for (const book of seedBooks) {
    const normalizedTitle = book.title.toLowerCase();
    if (knownTitles.has(normalizedTitle)) {
      skipped++;
      continue;
    }
    knownTitles.add(normalizedTitle);
    newBooks.push(book);
  }

  if (newBooks.length > 0) {
    await db.execute(sql`
      SELECT setval(
        pg_get_serial_sequence('books', 'id'),
        COALESCE(MAX(id), 1),
        COUNT(*) > 0
      )
      FROM books
    `);
  }

  for (let offset = 0; offset < newBooks.length; offset += batchSize) {
    await db.insert(books).values(newBooks.slice(offset, offset + batchSize));
  }

  console.log(`Seed complete: inserted ${newBooks.length}, skipped ${skipped} existing/duplicate title(s).`);
}

main().catch((error: unknown) => {
  console.error('Book seed failed:', error);
  process.exitCode = 1;
});
