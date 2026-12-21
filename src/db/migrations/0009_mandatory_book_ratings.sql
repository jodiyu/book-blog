ALTER TABLE "books"
ADD COLUMN "rating" double precision;
--> statement-breakpoint
UPDATE "books" SET "rating" = 1 WHERE "rating" IS NULL;
--> statement-breakpoint
ALTER TABLE "books"
ALTER COLUMN "rating" SET NOT NULL;
--> statement-breakpoint
ALTER TABLE "books"
ADD CONSTRAINT "books_rating_valid"
CHECK (
  "rating" >= 1
  AND "rating" <= 5
  AND "rating" IN (1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5)
);
