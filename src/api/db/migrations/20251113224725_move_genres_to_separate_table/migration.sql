/*
  Warnings:

  - You are about to drop the column `genres` on the `artist` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "artist" DROP COLUMN "genres";

-- CreateTable
CREATE TABLE "genre" (
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "genre_pkey" PRIMARY KEY ("name")
);

-- CreateTable
CREATE TABLE "artist_genre" (
    "artist_id" TEXT NOT NULL,
    "genre_name" TEXT NOT NULL,

    CONSTRAINT "artist_genre_pkey" PRIMARY KEY ("artist_id","genre_name")
);

-- AddForeignKey
ALTER TABLE "artist_genre" ADD CONSTRAINT "artist_genre_artist_id_fkey" FOREIGN KEY ("artist_id") REFERENCES "artist"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "artist_genre" ADD CONSTRAINT "artist_genre_genre_name_fkey" FOREIGN KEY ("genre_name") REFERENCES "genre"("name") ON DELETE RESTRICT ON UPDATE CASCADE;
