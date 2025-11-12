-- AlterTable: artist
ALTER TABLE "artist"
RENAME COLUMN "imageUrl" TO "image_url";

ALTER TABLE "artist"
ADD COLUMN "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "genres" TEXT[],
ADD COLUMN "popularity" INTEGER NOT NULL;

-- AlterTable: review
ALTER TABLE "review"
ADD COLUMN "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable: song
ALTER TABLE "song"
RENAME COLUMN "audio_preview_url" TO "preview_url";

ALTER TABLE "song"
RENAME COLUMN "thumbnail_url" TO "image_url";

ALTER TABLE "song"
RENAME COLUMN "date" TO "released_at";

ALTER TABLE "song"
DROP COLUMN "embed_url";

ALTER TABLE "song"
ADD COLUMN "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "popularity" INTEGER NOT NULL;