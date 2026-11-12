"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  createEventSchema,
  type CreateEventFormData,
} from "@/lib/validations/create-event-schema";

export function useCreateEventForm() {
  return useForm<CreateEventFormData>({
    resolver: zodResolver(createEventSchema),

    defaultValues: {
      eventName: "",
      organizerType: "",
      primaryCategory: "",
      secondaryCategory: "",
      organizingClub: "",
      coHostClub: "",
      description: "",
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
      eventMode: "",
      venue: "",
      venueDetails: "",
      meetingLink: "",
      registrationRequired: false,

      registrationStartDate: "",

      registrationEndDate: "",

      maximumCapacity: undefined,

      approvalRequired: false,

      eligibleAudience: [],

      attendanceRequired: true,

      certificateAvailable: true,
      eventBanner: undefined,
      eventPoster: undefined,
      supportingDocuments: undefined,
      detailsVerified: false,
    },

    mode: "onBlur",
  });
}
