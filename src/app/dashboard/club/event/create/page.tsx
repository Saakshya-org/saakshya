"use client";

import { useEffect, useState } from "react";
import { FormProvider } from "react-hook-form";

import { useCreateEventForm } from "@/hooks/useCreateEventForm";

import FormStepper from "@/components/ui/form/FormStepper";
import FormSection from "@/components/ui/form/FormSection";
import FormTitle from "@/components/ui/form/FormTitle";
import FormFooter from "@/components/ui/form/FormFooter";
import NumberField from "@/components/ui/form/NumberField";
import InputField from "@/components/ui/form/InputField";
import SelectField from "@/components/ui/form/SelectField";
import TextAreaField from "@/components/ui/form/TextAreaField";
import DatePickerField from "@/components/ui/form/DatePickerField";
import TimePickerField from "@/components/ui/form/TimePickerField";
import UploadZone from "@/components/ui/form/UploadZone";
import {
  ORGANIZER_TYPES,
  PRIMARY_EVENT_CATEGORIES,
  SECONDARY_EVENT_CATEGORIES,
  SAL_CLUBS,
} from "@/lib/event/event-config";

import type { CreateEventFormData } from "@/lib/validations/create-event-schema";

export default function CreateEventPage() {
  const form = useCreateEventForm();

  const [activeStep, setActiveStep] = useState("event-details");
  const clubOptions = SAL_CLUBS.map((club) => ({
    label: club,
    value: club,
  }));
  const eventMode = form.watch("eventMode");
  const registrationRequired = form.watch("registrationRequired");
  const onSubmit = (data: CreateEventFormData) => {
    console.log("Create Event:", data);
  };

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStep(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0.2,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <FormProvider {...form}>
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Create Event
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create and publish a new event for your club.
          </p>
        </div>

        {/* Stepper */}
        <FormStepper
          activeStep={activeStep}
          steps={[
            {
              id: "event-details",
              title: "Event Details",
            },
            {
              id: "schedule-venue",
              title: "Schedule & Venue",
            },
            {
              id: "registration",
              title: "Registration",
            },
            {
              id: "media-publish",
              title: "Media & Publish",
            },
          ]}
        />

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* STEP 1 */}
          <FormSection id="event-details">
            <FormTitle
              number={1}
              title="Event Details"
              description="Provide the basic information about the event you are organizing."
              tips={[
                "Use the official name of the event.",
                "Select the most appropriate primary category.",
                "Add a secondary category only when it is relevant.",
                "Keep the description clear and informative.",
              ]}
            />

            <div className="grid gap-5 md:grid-cols-2">
              <InputField
                name="eventName"
                label="Event Name"
                placeholder="e.g. AI Innovation Hackathon 2026"
                required
              />

              <SelectField
                name="organizerType"
                label="Organizer Type"
                placeholder="Select organizer type"
                required
                options={ORGANIZER_TYPES.map((item) => ({
                  label: item.label,
                  value: item.value,
                }))}
              />

              <SelectField
                name="primaryCategory"
                label="Primary Event Category"
                placeholder="Select primary category"
                required
                options={PRIMARY_EVENT_CATEGORIES.map((category) => ({
                  label: category,
                  value: category,
                }))}
              />

              <SelectField
                name="secondaryCategory"
                label="Secondary Event Category"
                placeholder="Select secondary category"
                options={SECONDARY_EVENT_CATEGORIES.map((category) => ({
                  label: category,
                  value: category,
                }))}
              />

              <SelectField
                name="organizingClub"
                label="Organizing Club"
                placeholder="Select organizing club"
                required
                options={clubOptions}
              />

              <SelectField
                name="coHostClub"
                label="Co-host / Collaborating Club"
                placeholder="Select if applicable"
                options={[
                  {
                    label: "None",
                    value: "none",
                  },
                  ...clubOptions,
                ]}
              />

              <div className="md:col-span-2">
                <TextAreaField
                  name="description"
                  label="Event Description"
                  placeholder="Briefly describe the event, its purpose and what participants can expect..."
                  required
                  maxLength={1000}
                  rows={6}
                />
              </div>
            </div>
          </FormSection>

          {/* PLACEHOLDERS — WE WILL BUILD THESE NEXT */}
          <FormSection id="schedule-venue">
            <FormTitle
              number={2}
              title="Schedule & Venue"
              description="Add when and where the event will take place."
              tips={[
                "For a multi-day event, use the actual start and end dates.",
                "Select the event mode carefully so the relevant venue details can be provided.",
                "Make sure the timing matches the official event schedule.",
              ]}
            />

            <div className="grid gap-5 md:grid-cols-2">
              <DatePickerField
                name="startDate"
                label="Start Date"
                placeholder="Select start date"
                required
              />

              <DatePickerField
                name="endDate"
                label="End Date"
                placeholder="Select end date"
                required
              />

              <TimePickerField name="startTime" label="Start Time" required />

              <TimePickerField name="endTime" label="End Time" required />

              <SelectField
                name="eventMode"
                label="Event Mode"
                placeholder="Select event mode"
                required
                options={[
                  {
                    label: "Offline",
                    value: "offline",
                  },
                  {
                    label: "Online",
                    value: "online",
                  },
                  {
                    label: "Hybrid",
                    value: "hybrid",
                  },
                ]}
              />
            </div>

            {(eventMode === "offline" || eventMode === "hybrid") && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <div className="mb-5">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Physical Venue
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Provide the location where participants will physically
                    attend.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <InputField
                    name="venue"
                    label="Venue"
                    placeholder="e.g. Seminar Hall"
                    required
                  />

                  <InputField
                    name="venueDetails"
                    label="Venue Details"
                    placeholder="e.g. Block A, 2nd Floor"
                  />
                </div>
              </div>
            )}

            {(eventMode === "online" || eventMode === "hybrid") && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <div className="mb-5">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Online Access
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Provide the meeting or streaming link for online
                    participants.
                  </p>
                </div>

                <InputField
                  name="meetingLink"
                  label="Meeting / Streaming Link"
                  placeholder="https://meet.google.com/..."
                  required
                />
              </div>
            )}
          </FormSection>

          <FormSection id="registration">
            <FormTitle
              number={3}
              title="Registration & Participation"
              description="Configure how students can register and participate in the event."
              tips={[
                "Enable registration only when participants need to register before attending.",
                "Set a capacity when the number of participants is limited.",
                "Use approval when registrations need to be reviewed by the organizer.",
              ]}
            />

            <div className="space-y-8">
              {/* Registration */}
              <div>
                <div className="mb-5">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Registration Settings
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Control whether participants need to register for this
                    event.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <SelectField
                    name="registrationRequired"
                    label="Registration Required"
                    placeholder="Select an option"
                    required
                    options={[
                      {
                        label: "Yes",
                        value: "true",
                      },
                      {
                        label: "No",
                        value: "false",
                      },
                    ]}
                  />

                  <SelectField
                    name="approvalRequired"
                    label="Approval Required"
                    placeholder="Select an option"
                    required
                    options={[
                      {
                        label: "Yes",
                        value: "true",
                      },
                      {
                        label: "No",
                        value: "false",
                      },
                    ]}
                  />
                </div>

                {registrationRequired && (
                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                    <div className="mb-5">
                      <h3 className="text-sm font-semibold text-slate-800">
                        Registration Window
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        Define when participants can register for the event.
                      </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                      <DatePickerField
                        name="registrationStartDate"
                        label="Registration Opens"
                        placeholder="Select date"
                        required
                      />

                      <DatePickerField
                        name="registrationEndDate"
                        label="Registration Closes"
                        placeholder="Select date"
                        required
                      />

                      <NumberField
                        name="maximumCapacity"
                        label="Maximum Capacity"
                        min={1}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Eligibility */}
              <div>
                <div className="mb-5">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Eligibility
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Select who can participate in the event.
                  </p>
                </div>

                <SelectField
                  name="eligibleAudience"
                  label="Eligible Audience"
                  placeholder="Select eligible participants"
                  required
                  options={[
                    {
                      label: "All Students",
                      value: "all-students",
                    },
                    {
                      label: "First Year Students",
                      value: "first-year",
                    },
                    {
                      label: "Second Year Students",
                      value: "second-year",
                    },
                    {
                      label: "Third Year Students",
                      value: "third-year",
                    },
                    {
                      label: "Fourth Year Students",
                      value: "fourth-year",
                    },
                    {
                      label: "Faculty",
                      value: "faculty",
                    },
                    {
                      label: "Alumni",
                      value: "alumni",
                    },
                    {
                      label: "External Participants",
                      value: "external",
                    },
                  ]}
                />
              </div>

              {/* Participation */}
              <div>
                <div className="mb-5">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Participation & Certification
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Configure attendance and certificate requirements.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <SelectField
                    name="attendanceRequired"
                    label="Attendance Required"
                    placeholder="Select an option"
                    required
                    options={[
                      {
                        label: "Yes",
                        value: "true",
                      },
                      {
                        label: "No",
                        value: "false",
                      },
                    ]}
                  />

                  <SelectField
                    name="certificateAvailable"
                    label="Certificate Available"
                    placeholder="Select an option"
                    required
                    options={[
                      {
                        label: "Yes",
                        value: "true",
                      },
                      {
                        label: "No",
                        value: "false",
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          </FormSection>

          <FormSection id="media-publish">
            <FormTitle
              number={4}
              title="Media & Publish"
              description="Add visual assets and review your event before publishing."
              tips={[
                "Use a clear, high-quality banner that represents the event.",
                "The event poster can contain detailed event information.",
                "Upload supporting documents such as schedules, brochures or rulebooks when required.",
              ]}
            />

            <div className="space-y-8">
              {/* Event Banner */}
              <div>
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Event Banner
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    This image will be used as the primary visual for the event.
                  </p>
                </div>

                <UploadZone
                  name="eventBanner"
                  title="Event Banner"
                  subtitle="Upload a high-quality banner for your event. Recommended size: 1200 × 600 px."
                  accept="image/png,image/jpeg"
                  required
                />
              </div>

              {/* Event Poster */}
              <div>
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Event Poster
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Upload the official poster participants will see.
                  </p>
                </div>

                <UploadZone
                  name="eventPoster"
                  title="Event Poster"
                  subtitle="Upload the official event poster for participants."
                  accept="image/png,image/jpeg"
                />
              </div>

              {/* Supporting Documents */}
              <div>
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Supporting Documents
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Add schedules, brochures, rulebooks or other event
                    documents.
                  </p>
                </div>

                <UploadZone
                  name="supportingDocuments"
                  title="Supporting Documents"
                  subtitle="Upload schedules, brochures, rulebooks or other relevant documents."
                  accept=".pdf,.doc,.docx"
                  multiple
                  maxFiles={5}
                />
              </div>

              {/* Verification */}
              <div
                className="
        rounded-2xl
        border
        border-blue-100
        bg-blue-50/50
        p-5
      "
              >
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    {...form.register("detailsVerified")}
                    className="
            mt-0.5
            h-4
            w-4
            rounded
            border-slate-300
            text-blue-600
            focus:ring-blue-500
          "
                  />

                  <span>
                    <span className="block text-sm font-medium text-slate-800">
                      I have verified the event details
                    </span>

                    <span className="mt-1 block text-xs text-slate-500">
                      I confirm that the information provided above is accurate
                      and ready for submission.
                    </span>
                  </span>
                </label>
              </div>
            </div>
          </FormSection>

          <FormFooter
            submitText="Create Event"
            description="Review your event details before creating the event."
          />
        </form>
      </div>
    </FormProvider>
  );
}
