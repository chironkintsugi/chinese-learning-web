-- AlterTable
ALTER TABLE "users" ADD COLUMN     "own_rev" BIGINT NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "check_ins" (
    "user_id" UUID NOT NULL,
    "day" DATE NOT NULL,
    "rev" BIGINT NOT NULL,

    CONSTRAINT "check_ins_pkey" PRIMARY KEY ("user_id","day")
);

-- CreateTable
CREATE TABLE "practice_minutes" (
    "user_id" UUID NOT NULL,
    "device_id" UUID NOT NULL,
    "day" DATE NOT NULL,
    "skill" TEXT NOT NULL,
    "minutes" DOUBLE PRECISION NOT NULL,
    "rev" BIGINT NOT NULL,

    CONSTRAINT "practice_minutes_pkey" PRIMARY KEY ("user_id","device_id","day","skill")
);

-- CreateTable
CREATE TABLE "sentence_scores" (
    "user_id" UUID NOT NULL,
    "mode" TEXT NOT NULL,
    "lesson_id" TEXT NOT NULL,
    "sentence" INTEGER NOT NULL,
    "score" SMALLINT,
    "rev" BIGINT NOT NULL,

    CONSTRAINT "sentence_scores_pkey" PRIMARY KEY ("user_id","mode","lesson_id","sentence")
);

-- CreateTable
CREATE TABLE "cards" (
    "user_id" UUID NOT NULL,
    "word" TEXT NOT NULL,
    "due" TIMESTAMPTZ(3) NOT NULL,
    "days" INTEGER NOT NULL,
    "ease" DOUBLE PRECISION NOT NULL,
    "reviewed_at" TIMESTAMPTZ(3) NOT NULL,
    "rev" BIGINT NOT NULL,

    CONSTRAINT "cards_pkey" PRIMARY KEY ("user_id","word")
);

-- CreateTable
CREATE TABLE "word_lists" (
    "user_id" UUID NOT NULL,
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "rev" BIGINT NOT NULL,

    CONSTRAINT "word_lists_pkey" PRIMARY KEY ("user_id","id")
);

-- CreateTable
CREATE TABLE "list_words" (
    "user_id" UUID NOT NULL,
    "list_id" TEXT NOT NULL,
    "word" TEXT NOT NULL,
    "pinyin" TEXT NOT NULL,
    "vi" TEXT NOT NULL,
    "added_at" TIMESTAMPTZ(3) NOT NULL,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "rev" BIGINT NOT NULL,

    CONSTRAINT "list_words_pkey" PRIMARY KEY ("user_id","list_id","word")
);

-- CreateTable
CREATE TABLE "favorites" (
    "user_id" UUID NOT NULL,
    "lesson_id" TEXT NOT NULL,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "rev" BIGINT NOT NULL,

    CONSTRAINT "favorites_pkey" PRIMARY KEY ("user_id","lesson_id")
);

-- CreateTable
CREATE TABLE "videos" (
    "user_id" UUID NOT NULL,
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "lesson" JSONB,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "rev" BIGINT NOT NULL,

    CONSTRAINT "videos_pkey" PRIMARY KEY ("user_id","id")
);

-- CreateTable
CREATE TABLE "talks" (
    "user_id" UUID NOT NULL,
    "id" TEXT NOT NULL,
    "scenario_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "partner" TEXT NOT NULL,
    "at" TIMESTAMPTZ(3) NOT NULL,
    "used" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,
    "lines" JSONB NOT NULL,
    "rev" BIGINT NOT NULL,

    CONSTRAINT "talks_pkey" PRIMARY KEY ("user_id","id")
);

-- CreateTable
CREATE TABLE "scenarios" (
    "user_id" UUID NOT NULL,
    "id" TEXT NOT NULL,
    "data" JSONB,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "rev" BIGINT NOT NULL,

    CONSTRAINT "scenarios_pkey" PRIMARY KEY ("user_id","id")
);

-- CreateTable
CREATE TABLE "game_bests" (
    "user_id" UUID NOT NULL,
    "game" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "rev" BIGINT NOT NULL,

    CONSTRAINT "game_bests_pkey" PRIMARY KEY ("user_id","game")
);

-- CreateIndex
CREATE INDEX "check_ins_user_id_rev_idx" ON "check_ins"("user_id", "rev");

-- CreateIndex
CREATE INDEX "practice_minutes_user_id_rev_idx" ON "practice_minutes"("user_id", "rev");

-- CreateIndex
CREATE INDEX "sentence_scores_user_id_rev_idx" ON "sentence_scores"("user_id", "rev");

-- CreateIndex
CREATE INDEX "cards_user_id_rev_idx" ON "cards"("user_id", "rev");

-- CreateIndex
CREATE INDEX "word_lists_user_id_rev_idx" ON "word_lists"("user_id", "rev");

-- CreateIndex
CREATE INDEX "list_words_user_id_rev_idx" ON "list_words"("user_id", "rev");

-- CreateIndex
CREATE INDEX "favorites_user_id_rev_idx" ON "favorites"("user_id", "rev");

-- CreateIndex
CREATE INDEX "videos_user_id_rev_idx" ON "videos"("user_id", "rev");

-- CreateIndex
CREATE INDEX "talks_user_id_rev_idx" ON "talks"("user_id", "rev");

-- CreateIndex
CREATE INDEX "scenarios_user_id_rev_idx" ON "scenarios"("user_id", "rev");

-- CreateIndex
CREATE INDEX "game_bests_user_id_rev_idx" ON "game_bests"("user_id", "rev");

-- AddForeignKey
ALTER TABLE "check_ins" ADD CONSTRAINT "check_ins_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "practice_minutes" ADD CONSTRAINT "practice_minutes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sentence_scores" ADD CONSTRAINT "sentence_scores_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cards" ADD CONSTRAINT "cards_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_lists" ADD CONSTRAINT "word_lists_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "list_words" ADD CONSTRAINT "list_words_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "videos" ADD CONSTRAINT "videos_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "talks" ADD CONSTRAINT "talks_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scenarios" ADD CONSTRAINT "scenarios_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "game_bests" ADD CONSTRAINT "game_bests_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

