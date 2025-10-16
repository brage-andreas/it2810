/*
  Warnings:

  - A unique constraint covering the columns `[track_id]` on the table `song` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `embed_url` to the `song` table without a default value. This is not possible if the table is not empty.
  - Added the required column `thumbnail_url` to the `song` table without a default value. This is not possible if the table is not empty.
  - Added the required column `track_id` to the `song` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "song" ADD COLUMN     "date" TIMESTAMP(3),
ADD COLUMN     "embed_url" TEXT NOT NULL,
ADD COLUMN     "thumbnail_url" TEXT NOT NULL,
ADD COLUMN     "track_id" TEXT NOT NULL,
ADD COLUMN     "audio_preview_url" TEXT;

-- CreateTable
CREATE TABLE "artist" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "artist_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "song_artist" (
    "song_id" TEXT NOT NULL,
    "artist_id" TEXT NOT NULL,

    CONSTRAINT "song_artist_pkey" PRIMARY KEY ("song_id","artist_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "artist_name_key" ON "artist"("name");

-- CreateIndex
CREATE UNIQUE INDEX "song_track_id_key" ON "song"("track_id");

-- AddForeignKey
ALTER TABLE "song_artist" ADD CONSTRAINT "song_artist_song_id_fkey" FOREIGN KEY ("song_id") REFERENCES "song"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "song_artist" ADD CONSTRAINT "song_artist_artist_id_fkey" FOREIGN KEY ("artist_id") REFERENCES "artist"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
