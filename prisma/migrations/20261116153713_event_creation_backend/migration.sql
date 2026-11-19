-- CreateEnum
CREATE TYPE "EventMode" AS ENUM ('OFFLINE', 'ONLINE', 'HYBRID');

-- CreateEnum
CREATE TYPE "EventStatus" AS ENUM ('DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "CSHoursRequestStatus" AS ENUM ('NOT_REQUIRED', 'PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "DonationCategory" AS ENUM ('FOOD', 'STATIONERY', 'CLOTHES', 'TOYS', 'HEALTH_HYGIENE');

-- CreateEnum
CREATE TYPE "EventDocumentType" AS ENUM ('POSTER', 'SUPPORTING_DOCUMENT');

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "additionalBenefits" TEXT,
ADD COLUMN     "allUniversityStudents" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "category" TEXT,
ADD COLUMN     "collaboratingClub" TEXT,
ADD COLUMN     "csHoursChangeReason" TEXT,
ADD COLUMN     "csHoursRequestStatus" "CSHoursRequestStatus" NOT NULL DEFAULT 'NOT_REQUIRED',
ADD COLUMN     "detailsVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "eligibleYears" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "endDate" TIMESTAMP(3),
ADD COLUMN     "eventMode" "EventMode",
ADD COLUMN     "facultyCoordinatorContact" TEXT,
ADD COLUMN     "facultyCoordinatorName" TEXT,
ADD COLUMN     "keepRegistrationOpen" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "maximumCapacity" INTEGER,
ADD COLUMN     "meetingLink" TEXT,
ADD COLUMN     "ngoVisitIncluded" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "oneDayEvent" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "registrationEndAt" TIMESTAMP(3),
ADD COLUMN     "registrationRequired" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "registrationStartAt" TIMESTAMP(3),
ADD COLUMN     "requestCSHoursChange" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "requestedCSHours" INTEGER,
ADD COLUMN     "sameTimeAllDates" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "startDate" TIMESTAMP(3),
ADD COLUMN     "status" "EventStatus" NOT NULL DEFAULT 'PENDING_APPROVAL',
ADD COLUMN     "studentCoordinatorContact" TEXT,
ADD COLUMN     "studentCoordinatorName" TEXT,
ADD COLUMN     "venue" TEXT,
ADD COLUMN     "venueDetails" TEXT;

-- Preserve existing events
UPDATE "Event"
SET "status" = 'APPROVED';

-- CreateTable
CREATE TABLE "EventSchedule" (
    "id" SERIAL NOT NULL,
    "eventId" INTEGER NOT NULL,
    "date" DATE NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EventSchedule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EventDonation" (
    "id" SERIAL NOT NULL,
    "eventId" INTEGER NOT NULL,
    "category" "DonationCategory" NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "EventDonation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DonationCollectionSlot" (
    "id" SERIAL NOT NULL,
    "eventId" INTEGER NOT NULL,
    "date" DATE NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DonationCollectionSlot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NgoVisitSlot" (
    "id" SERIAL NOT NULL,
    "eventId" INTEGER NOT NULL,
    "date" DATE NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NgoVisitSlot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EventDocument" (
    "id" SERIAL NOT NULL,
    "eventId" INTEGER NOT NULL,
    "fileType" "EventDocumentType" NOT NULL,
    "storagePath" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EventDocument_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "EventSchedule_eventId_idx" ON "EventSchedule"("eventId");

-- CreateIndex
CREATE INDEX "EventSchedule_date_idx" ON "EventSchedule"("date");

-- CreateIndex
CREATE INDEX "EventDonation_eventId_idx" ON "EventDonation"("eventId");

-- CreateIndex
CREATE UNIQUE INDEX "EventDonation_eventId_category_key" ON "EventDonation"("eventId", "category");

-- CreateIndex
CREATE INDEX "DonationCollectionSlot_eventId_idx" ON "DonationCollectionSlot"("eventId");

-- CreateIndex
CREATE INDEX "DonationCollectionSlot_date_idx" ON "DonationCollectionSlot"("date");

-- CreateIndex
CREATE INDEX "NgoVisitSlot_eventId_idx" ON "NgoVisitSlot"("eventId");

-- CreateIndex
CREATE INDEX "NgoVisitSlot_date_idx" ON "NgoVisitSlot"("date");

-- CreateIndex
CREATE UNIQUE INDEX "EventDocument_storagePath_key" ON "EventDocument"("storagePath");

-- CreateIndex
CREATE INDEX "EventDocument_eventId_idx" ON "EventDocument"("eventId");

-- CreateIndex
CREATE INDEX "EventDocument_eventId_fileType_idx" ON "EventDocument"("eventId", "fileType");

-- CreateIndex
CREATE INDEX "Event_clubId_idx" ON "Event"("clubId");

-- CreateIndex
CREATE INDEX "Event_clubId_status_idx" ON "Event"("clubId", "status");

-- CreateIndex
CREATE INDEX "Event_status_idx" ON "Event"("status");

-- CreateIndex
CREATE INDEX "Event_date_idx" ON "Event"("date");

-- CreateIndex
CREATE INDEX "Event_startDate_endDate_idx" ON "Event"("startDate", "endDate");

-- CreateIndex
CREATE INDEX "Event_type_idx" ON "Event"("type");

-- AddForeignKey
ALTER TABLE "EventSchedule" ADD CONSTRAINT "EventSchedule_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EventDonation" ADD CONSTRAINT "EventDonation_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationCollectionSlot" ADD CONSTRAINT "DonationCollectionSlot_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NgoVisitSlot" ADD CONSTRAINT "NgoVisitSlot_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EventDocument" ADD CONSTRAINT "EventDocument_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
