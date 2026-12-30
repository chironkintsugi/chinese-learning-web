-- AlterTable
ALTER TABLE "lessons" ADD COLUMN     "hidden" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "published" JSONB,
ADD COLUMN     "published_at" TIMESTAMPTZ(3),
ADD COLUMN     "published_sentences" JSONB,
ADD COLUMN     "published_version" INTEGER,
ADD COLUMN     "submitted_version" INTEGER;
