"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import {
  createEventSchema,
  type CreateEventFormData,
} from "@/lib/validations/create-event-schema";

export function useCreateEventForm() {
  return useForm<
    z.input<typeof createEventSchema>,
    any,
    CreateEventFormData
  >({
    resolver: zodResolver(createEventSchema),

    defaultValues: {
      // STEP 1: Event Details
      eventName: "",
      eventCategory: "",
      description: "",
      collaboratingClub: "",

      // STEP 2: Schedule & Venue
      startDate: "",
      endDate: "",
      startTime: "",
      oneDayEvent: false,
      endTime: "",
      sameTimeAllDates: true,
      dailyTimings: [],
      eventMode: "offline",
      venue: "",
      venueDetails: "",
      meetingLink: "",

      // STEP 3: Registration & Eligibility
      registrationRequired: false,
      registrationStartDate: "",
      registrationStartTime: "",
      registrationEndDate: "",
      registrationEndTime: "",
      keepRegistrationOpen: false,
      maximumCapacity: undefined,
      eligibleYears: [],
      allUniversityStudents: false,

      // STEP 4: CS Hours
      csHours: undefined,
      requestCSHoursChange: false,
      requestedCSHours: undefined,
      csHoursChangeReason: "",
      donationCategories: [],
      donationQuantities: {
        food: 0,
        stationery: 0,
        clothes: 0,
        toys: 0,
        health: 0,
      },
      donationCollectionSlots: [],
      ngoVisitIncluded: false,
      ngoVisitSlots: [],

      // Additional Details
      additionalBenefits: "",
      eventPoster: [],
      supportingDocuments: [],

      studentCoordinatorName: "",
      studentCoordinatorContact: "",
      facultyCoordinatorName: "",
      facultyCoordinatorContact: "",

      detailsVerified: false,
    },

    mode: "onBlur",
  });
}
