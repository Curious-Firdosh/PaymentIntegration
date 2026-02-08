-- CreateEnum
CREATE TYPE "stripe_Plan" AS ENUM ('FREE', 'PREMIUM');

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "plan" "stripe_Plan" NOT NULL DEFAULT 'FREE',
ADD COLUMN     "stripeCustmerId" TEXT;

-- CreateTable
CREATE TABLE "StripeSubcription" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "plan" "stripe_Plan" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StripeSubcription_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "StripeSubcription_userId_key" ON "StripeSubcription"("userId");

-- AddForeignKey
ALTER TABLE "StripeSubcription" ADD CONSTRAINT "StripeSubcription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
