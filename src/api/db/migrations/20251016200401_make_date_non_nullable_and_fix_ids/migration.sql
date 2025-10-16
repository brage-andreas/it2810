/*
  Warnings:

  - You are about to drop the column `track_id` on the `song` table. All the data in the column will be lost.
  - Made the column `date` on table `song` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "public"."artist_name_key";

-- DropIndex
DROP INDEX "public"."song_track_id_key";

-- AlterTable
ALTER TABLE "song" DROP COLUMN "track_id",
ALTER COLUMN "date" SET NOT NULL;
