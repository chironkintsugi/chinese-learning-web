-- CreateTable
CREATE TABLE "topics" (
    "slug" TEXT NOT NULL,
    "name_vi" TEXT,
    "name_zh" TEXT,
    "emoji" TEXT,
    "color" SMALLINT,
    "position" SMALLINT,
    "hidden" BOOLEAN NOT NULL DEFAULT false,
    "merged_into" TEXT,

    CONSTRAINT "topics_pkey" PRIMARY KEY ("slug")
);

-- CreateTable
CREATE TABLE "topic_terms" (
    "topic" TEXT NOT NULL,
    "word" TEXT NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "topic_terms_pkey" PRIMARY KEY ("topic","word")
);

-- CreateTable
CREATE TABLE "settings" (
    "key" TEXT NOT NULL,
    "value" JSONB NOT NULL,

    CONSTRAINT "settings_pkey" PRIMARY KEY ("key")
);

