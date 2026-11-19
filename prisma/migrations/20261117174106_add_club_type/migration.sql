-- CreateEnum
CREATE TYPE "ClubType" AS ENUM ('CS', 'GP');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "clubType" "ClubType";
