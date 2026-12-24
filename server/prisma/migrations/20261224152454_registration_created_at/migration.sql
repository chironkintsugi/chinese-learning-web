-- DropIndex
DROP INDEX "registrations_expires_at_idx";

-- AlterTable
ALTER TABLE "registrations" ADD COLUMN     "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "registrations_created_at_idx" ON "registrations"("created_at");
