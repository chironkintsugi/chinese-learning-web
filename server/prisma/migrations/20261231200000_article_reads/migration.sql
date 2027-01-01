-- CreateTable
CREATE TABLE "article_reads" (
    "user_id" UUID NOT NULL,
    "article_id" UUID NOT NULL,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "rev" BIGINT NOT NULL,

    CONSTRAINT "article_reads_pkey" PRIMARY KEY ("user_id","article_id")
);

-- CreateIndex
CREATE INDEX "article_reads_user_id_rev_idx" ON "article_reads"("user_id", "rev");

-- AddForeignKey
ALTER TABLE "article_reads" ADD CONSTRAINT "article_reads_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
