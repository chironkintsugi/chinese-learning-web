-- AlterTable
ALTER TABLE "articles" ADD COLUMN     "import_id" UUID,
ADD COLUMN     "text_hash" TEXT;

-- CreateTable
CREATE TABLE "imports" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "author_id" UUID,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "imports_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "imports_created_at_id_idx" ON "imports"("created_at", "id");

-- CreateIndex
CREATE INDEX "articles_text_hash_idx" ON "articles"("text_hash");

-- CreateIndex
CREATE INDEX "articles_import_id_idx" ON "articles"("import_id");

-- AddForeignKey
ALTER TABLE "articles" ADD CONSTRAINT "articles_import_id_fkey" FOREIGN KEY ("import_id") REFERENCES "imports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "imports" ADD CONSTRAINT "imports_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Articles from before: the same as textKey() in shared/src/articles.ts with SHA-256
UPDATE "articles" a SET "text_hash" = encode(sha256(convert_to(t.key, 'UTF8')), 'hex')
FROM (
  SELECT "id", regexp_replace(
    (SELECT string_agg(s.value->>'hanzi', '' ORDER BY s.ordinality) FROM jsonb_array_elements("sentences") WITH ORDINALITY s),
    '[^\u3005\u3007\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\U00020000-\U0003ffff]', '', 'g') AS key
  FROM "articles"
) t
WHERE t."id" = a."id" AND t.key <> '';
