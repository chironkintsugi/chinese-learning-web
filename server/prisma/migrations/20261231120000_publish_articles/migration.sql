-- AlterTable
ALTER TABLE "articles" ADD COLUMN     "archived" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "note" TEXT;

-- CreateTable
CREATE TABLE "article_versions" (
    "article_id" UUID NOT NULL,
    "version" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "sentences" JSONB NOT NULL,
    "hanzi" INTEGER NOT NULL,
    "translated" BOOLEAN NOT NULL,
    "topic" TEXT NOT NULL,
    "more_topics" TEXT[],
    "level" SMALLINT NOT NULL,
    "source" TEXT NOT NULL,
    "source_url" TEXT NOT NULL,
    "rights" TEXT NOT NULL,
    "visible_from" TIMESTAMPTZ(3) NOT NULL,
    "visible_until" TIMESTAMPTZ(3),
    "published_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "article_versions_pkey" PRIMARY KEY ("article_id","version")
);

-- CreateIndex
CREATE INDEX "article_versions_published_at_article_id_idx" ON "article_versions"("published_at", "article_id");

-- AddForeignKey
ALTER TABLE "article_versions" ADD CONSTRAINT "article_versions_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

