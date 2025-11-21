/*
  Warnings:

  - Added the required column `created_by` to the `song` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "song" ADD COLUMN     "created_by" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "song" ADD CONSTRAINT "song_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "db_user"("username") ON DELETE RESTRICT ON UPDATE CASCADE;
