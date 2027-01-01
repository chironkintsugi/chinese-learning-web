-- AlterTable
ALTER TABLE "topics" ADD COLUMN     "hint" TEXT;

-- CreateTable
CREATE TABLE "ai_calls" (
    "id" SERIAL NOT NULL,
    "at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "kind" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "input_tokens" INTEGER,
    "output_tokens" INTEGER,
    "cost" DOUBLE PRECISION NOT NULL,
    "result" TEXT NOT NULL DEFAULT 'running',

    CONSTRAINT "ai_calls_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ai_calls_at_idx" ON "ai_calls"("at");
