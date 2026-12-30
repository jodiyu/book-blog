import { db } from '@/lib/db';
import { books } from '@/db/schema';
import { NextResponse } from 'next/server';
// import { isNotNull } from 'drizzle-orm'

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const result = await db
      .select({
        id: books.id,
        title: books.title,
        author: books.author,
        cover: books.cover,
        review: books.review,
        quote: books.quote,
        genre: books.genre,
        rating: books.rating,
        yearRead: books.yearRead,
      })
      .from(books)
      //.where(isNotNull(books.review)) uncomment this once i figure out stuff
      .orderBy(books.id);
      console.log("Here is api call result:", result)
      return NextResponse.json(result, {
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      });
  } catch (err) {
    console.error("Error fetching books: ", err);
    return NextResponse.json(
      { error: "Internal server error" },
      {
        status: 500,
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      },
    );

  }
}




// Contact: Deprecated
// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const { firstName, lastName, email, message } = body;

//     if (!firstName || !lastName || !email || !message) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
//     }

//     // Insert using Drizzle ORM
//     await db.insert(contacts).values({
//       firstName,
//       lastName,
//       email,
//       message,
//     });

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error('Error inserting contact:', error);
//     return NextResponse.json({ error: 'Server error' }, { status: 500 });
//   }
// }