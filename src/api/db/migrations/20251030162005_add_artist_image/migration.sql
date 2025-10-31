-- AlterTable
ALTER TABLE "artist" ADD COLUMN  "imageUrl" TEXT NOT NULL DEFAULT 'https://i.scdn.co/image/ab67616d0000b273b66207bf769932ffa9b71950';

ALTER TABLE "artist" ALTER COLUMN "imageUrl" DROP DEFAULT;