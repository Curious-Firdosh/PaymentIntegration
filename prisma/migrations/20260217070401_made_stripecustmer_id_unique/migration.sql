/*
  Warnings:

  - A unique constraint covering the columns `[stripeCustmerId]` on the table `user` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "user_stripeCustmerId_key" ON "user"("stripeCustmerId");
