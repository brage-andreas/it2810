/*
  Warnings:

  - A unique constraint covering the columns `[song_id,username]` on the table `review` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `username` to the `review` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "review" ADD COLUMN     "username" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "db_user" (
    "username" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "avatar_uri" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "db_user_pkey" PRIMARY KEY ("username")
);

-- CreateIndex
CREATE UNIQUE INDEX "review_song_id_username_key" ON "review"("song_id", "username");

-- AddForeignKey
ALTER TABLE "review" ADD CONSTRAINT "review_username_fkey" FOREIGN KEY ("username") REFERENCES "db_user"("username") ON DELETE RESTRICT ON UPDATE CASCADE;
