-- CreateTable
CREATE TABLE "song_favorite" (
    "username" TEXT NOT NULL,
    "song_id" TEXT NOT NULL,

    CONSTRAINT "song_favorite_pkey" PRIMARY KEY ("username","song_id")
);

-- AddForeignKey
ALTER TABLE "song_favorite" ADD CONSTRAINT "song_favorite_username_fkey" FOREIGN KEY ("username") REFERENCES "db_user"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "song_favorite" ADD CONSTRAINT "song_favorite_song_id_fkey" FOREIGN KEY ("song_id") REFERENCES "song"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
