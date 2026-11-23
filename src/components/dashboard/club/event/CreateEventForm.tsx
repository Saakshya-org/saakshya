"use client";

import { useEffect, useState } from "react";
import { FormProvider, useFieldArray } from "react-hook-form";

import { useCreateEventForm } from "@/hooks/useCreateEventForm";

import FormStepper from "@/components/ui/form/FormStepper";
import FormSection from "@/components/ui/form/FormSection";
import FormTitle from "@/components/ui/form/FormTitle";
import FormFooter from "@/components/ui/form/FormFooter";
import InputField from "@/components/ui/form/InputField";
import SelectField from "@/components/ui/form/SelectField";
import TextAreaField from "@/components/ui/form/TextAreaField";
import DatePickerField from "@/components/ui/form/DatePickerField";
import TimePickerField from "@/components/ui/form/TimePickerField";
import UploadZone from "@/components/ui/form/UploadZone";
import { ALL_CLUBS, getEventSOPAllocation } from "@/lib/event/event-config";
import type { CreateEventFormData } from "@/lib/validations/create-event-schema";

import { format } from "date-fns";

const EVENT_CATEGORIES = [
  "Seminar",
  "Workshop",
  "Conference",
  "Cultural",
  "Sports",
  "Games",
  "SDG Game",
  "Quiz",
  "Hackathon",
  "Career Counselling",
  "Industrial Visit",
  "Extension & Outreach",
  "NGO Visit",
  "Village Visit",
  "Plantation Drive",
  "Cleanliness Drive",
  "Donation Drive",
  "Awareness Drive",
  "Meditation / Yoga / Wellness",
  "Film Screening",
  "Group Discussion / Debate",
  "Others",
];

const YEARS = [
  { label: "First Year", value: "first-year" },
  { label: "Second Year", value: "second-year" },
  { label: "Third Year", value: "third-year" },
  { label: "Fourth Year", value: "fourth-year" },
  { label: "Fifth Year", value: "fifth-year" },
];

const DEPARTMENTS = [
  "Computer Science & Engineering",
  "CSE (AI & ML)",
  "CSE (Data Science)",
  "Information Technology",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Civil Engineering",
  "Management",
  "Law",
];

const DONATION_RULES = [
  {
    value: "food",
    label: "Food Items",
    hours: "1 CS Hour per item",
    limit: "Maximum 10 CS Hours",
    guideline: "Food items should be safe and suitable for donation.",
  },
  {
    value: "stationery",
    label: "Stationery Kits / Packets",
    hours: "2 CS Hours per packet",
    limit: "Maximum 10 CS Hours",
    guideline:
      "Individual pens, pencils and erasers are not eligible as separate donations.",
  },
  {
    value: "clothes",
    label: "Clothes",
    hours: "2 CS Hours per item",
    limit: "Maximum 10 CS Hours",
    guideline: "Clothes must be clean, wearable and in good condition.",
  },
  {
    value: "toys",
    label: "Toys",
    hours: "2 CS Hours per item",
    limit: "Maximum 10 CS Hours",
    guideline: "Toys should be usable and in good condition.",
  },
  {
    value: "health",
    label: "Health & Hygiene Items",
    hours: "3 CS Hours per item",
    limit: "Maximum 15 CS Hours",
    guideline: "All health and hygiene products must be sealed and unopened.",
  },
];

const SectionHeading = ({
  title,
  description,
}: {
  title: string;
  description?: string;
}) => (
  <div className="mb-5">
    <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
    {description && (
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    )}
  </div>
);

const CheckboxItem = ({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) => (
  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-blue-300 hover:bg-blue-50/40">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
    />
    <span className="text-sm text-slate-700">{label}</span>
  </label>
);
function getEventAllocation(category: string, date: string, isCSClub: boolean) {
  const selectedDate = date ? new Date(`${date}T00:00:00`) : new Date();

  const day = selectedDate.getDay();
  const isWorkingDay = day !== 0 && day !== 6;

  return getEventSOPAllocation(category, isWorkingDay, isCSClub);
}

type CreateEventFormProps = {
  onSuccess?: () => void;
};

export default function CreateEventForm({ onSuccess }: CreateEventFormProps) {
  const form = useCreateEventForm();
  const [clubType, setClubType] = useState<"CS" | "GP" | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState("");

  const [activeStep, setActiveStep] = useState("event-details");

  const { control, watch, setValue, handleSubmit } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "dailyTimings",
  });
  const {
    fields: donationFields,
    append: appendDonationSlot,
    remove: removeDonationSlot,
  } = useFieldArray({
    control,
    name: "donationCollectionSlots",
  });

  const {
    fields: ngoVisitFields,
    append: appendNgoVisit,
    remove: removeNgoVisit,
  } = useFieldArray({
    control,
    name: "ngoVisitSlots",
  });

  const ngoVisitIncluded = watch("ngoVisitIncluded");
  const eventCategory = watch("eventCategory");
  const startDate = watch("startDate");
  const isCSClub = clubType === "CS";

  const eventAllocation = getEventAllocation(
    eventCategory,
    startDate,
    isCSClub,
  );
  const requestCSHoursChange = watch("requestCSHoursChange");

  const standardCSHours = eventAllocation.hours;
  const requiresSALApproval = eventAllocation.requiresSALApproval;

  const eventMode = watch("eventMode");
  const registrationRequired = watch("registrationRequired");
  const sameTimeAllDates = watch("sameTimeAllDates");
  const oneDayEvent = watch("oneDayEvent");
  const endDate = watch("endDate");

  const keepRegistrationOpen = watch("keepRegistrationOpen");
  const startTime = watch("startTime");
  const dailyTimings = watch("dailyTimings") ?? [];
  const allUniversityStudents = watch("allUniversityStudents");
  const selectedDonationCategories = watch("donationCategories") ?? [];

  const selectedYears = watch("eligibleYears") ?? [];

  const donationQuantities = watch("donationQuantities");

  const donationRates: Record<string, number> = {
    food: 1,
    stationery: 2,
    clothes: 2,
    toys: 2,
    health: 3,
  };

  const donationLimits: Record<string, number> = {
    food: 10,
    stationery: 10,
    clothes: 10,
    toys: 10,
    health: 15,
  };

  const donationTotal = selectedDonationCategories.reduce(
    (total: number, category: string) => {
      const quantity =
        donationQuantities?.[category as keyof typeof donationQuantities] ?? 0;

      const rate = donationRates[category] ?? 0;
      const limit = donationLimits[category] ?? 0;

      return total + Math.min(quantity * rate, limit);
    },
    0,
  );
  useEffect(() => {
    async function fetchClubProfile() {
      try {
        const response = await fetch("/api/me");

        if (!response.ok) {
          throw new Error("Unable to fetch club profile.");
        }

        const user = await response.json();

        if (user.role !== "CLUB") {
          throw new Error("Only club accounts can create events.");
        }

        if (user.clubType !== "CS" && user.clubType !== "GP") {
          throw new Error("Your club has not been classified as CS or GP.");
        }

        setClubType(user.clubType);
      } catch (error) {
        console.error("Club profile error:", error);
        setProfileError(
          error instanceof Error
            ? error.message
            : "Unable to load club profile.",
        );
      } finally {
        setProfileLoading(false);
      }
    }

    fetchClubProfile();
  }, []);

  useEffect(() => {
    if (!startDate || !endDate || oneDayEvent || sameTimeAllDates) {
      remove();
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return;
    }

    const dates: string[] = [];
    const current = new Date(start);

    while (current <= end && dates.length < 31) {
      dates.push(format(current, "yyyy-MM-dd"));
      current.setDate(current.getDate() + 1);
    }

    remove();

    dates.forEach((date) => {
      append({
        date,
        startTime: "",
        endTime: "",
      });
    });
  }, [startDate, endDate, sameTimeAllDates, oneDayEvent, append, remove]);

  // Automatically set end date for one-day events
  useEffect(() => {
    if (oneDayEvent && startDate) {
      setValue("endDate", startDate, {
        shouldValidate: true,
        shouldDirty: true,
      });

      setValue("sameTimeAllDates", true);
    }
  }, [oneDayEvent, startDate, setValue]);

  // Automatically close registration at the event start
  useEffect(() => {
    if (registrationRequired && keepRegistrationOpen) {
      if (startDate) {
        setValue("registrationEndDate", startDate, {
          shouldValidate: true,
        });
      }

      if (startTime) {
        setValue("registrationEndTime", startTime, {
          shouldValidate: true,
        });
      }
    }
  }, [
    registrationRequired,
    keepRegistrationOpen,
    startDate,
    startTime,
    setValue,
  ]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");

    const scrollContainer = document.querySelector<HTMLElement>(
      '[data-modal-scroll-container="true"]',
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveStep(visible[0].target.id);
        }
      },
      {
        root: scrollContainer,
        rootMargin: "-15% 0px -65% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (eventCategory !== "Donation Drive") {
      setValue("ngoVisitIncluded", false, {
        shouldValidate: true,
      });

      removeNgoVisit();
    }
  }, [eventCategory, setValue, removeNgoVisit]);

  const toggleArrayValue = (
    field: "eligibleYears" | "donationCategories",
    value: string,
  ) => {
    const current = watch(field) ?? [];

    const updated = current.includes(value)
      ? current.filter((item: string) => item !== value)
      : [...current, value];

    setValue(field, updated, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = async (data: CreateEventFormData) => {
    try {
      // Separate uploaded files from the regular form data.
      const { eventPoster, supportingDocuments, ...eventData } = data;

      // Create multipart form data.
      const formData = new FormData();

      // Send regular event information as JSON.
      formData.append("payload", JSON.stringify(eventData));

      // Attach the event poster.
      if (Array.isArray(eventPoster)) {
        eventPoster.forEach((file) => {
          if (file instanceof File) {
            formData.append("eventPoster", file);
          }
        });
      }

      // Attach supporting documents.
      if (Array.isArray(supportingDocuments)) {
        supportingDocuments.forEach((file) => {
          if (file instanceof File) {
            formData.append("supportingDocuments", file);
          }
        });
      }

      // Send the request to our backend.
      const response = await fetch("/api/events", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Event creation failed:", result);
        alert(result.error || "Failed to create event.");
        return;
      }

      console.log("Event created:", result);

      alert("Event submitted successfully! It is now pending approval.");

      form.reset();
      onSuccess?.();
    } catch (error) {
      console.error("Event submission error:", error);
      alert("Something went wrong while submitting the event.");
    }
  };
  if (profileLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-slate-500">Loading club profile...</p>
      </div>
    );
  }

  if (profileError || !clubType) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-semibold text-red-700">
          Unable to load club information
        </p>
        <p className="mt-2 text-sm text-red-600">
          {profileError || "Club classification not found."}
        </p>
      </div>
    );
  }

  return (
    <FormProvider {...form}>
      <div className="mx-auto w-full max-w-[1200px]">
        <FormStepper
          activeStep={activeStep}
          steps={[
            { id: "event-details", title: "Event Details" },
            { id: "schedule-venue", title: "Schedule & Venue" },
            { id: "registration", title: "Registration" },
            { id: "additional-details", title: "Additional Details" },
          ]}
        />

        <form
          onSubmit={handleSubmit(onSubmit, (errors) => {
            console.log("VALIDATION ERRORS:", JSON.stringify(errors, null, 2));
            console.log(
              "FORM ERRORS:",
              JSON.stringify(form.formState.errors, null, 2),
            );
            console.log("FORM VALUES:", form.getValues());

            alert("Validation failed. Check the browser Console for details.");
          })}
          className="space-y-8"
        >
          {/* STEP 1: EVENT DETAILS */}

          <FormSection id="event-details">
            <FormTitle
              number={1}
              title="Event Details"
              description="Provide the basic information about your event."
              tips={[
                "Use the official name of the event.",
                "Choose one category that best describes the event.",
                "Mention the purpose and expected outcomes clearly.",
                "Add collaborating clubs only when applicable.",
              ]}
            />

            <div className="grid gap-5 md:grid-cols-2">
              <InputField
                name="eventName"
                label="Event Name"
                placeholder="e.g. Community Outreach Initiative 2026"
                required
              />

              <SelectField
                name="eventCategory"
                label="Event Category"
                placeholder="Select event category"
                required
                options={EVENT_CATEGORIES.map((category) => ({
                  label: category,
                  value: category,
                }))}
              />

              <div className="md:col-span-2">
                <TextAreaField
                  name="description"
                  label="Event Description"
                  placeholder="Describe the event, its purpose, activities and what participants can expect..."
                  required
                  maxLength={1000}
                  rows={5}
                />
              </div>
            </div>

            <div className="mt-6">
              <SelectField
                name="collaboratingClub"
                label="Collaborating Club (Optional)"
                placeholder="Select a collaborating club"
                options={ALL_CLUBS.map((club) => ({
                  label: club,
                  value: club,
                }))}
              />
            </div>
          </FormSection>

          {/* STEP 2: SCHEDULE & VENUE */}

          <FormSection id="schedule-venue">
            <FormTitle
              number={2}
              title="Schedule & Venue"
              description="Configure the event dates, timings and location."
              tips={[
                "Use the actual start and end dates.",
                "For multi-day events, specify timings for each date if needed.",
                "Select the correct event mode.",
              ]}
            />

            <div className="space-y-5">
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
                  disabled={oneDayEvent}
                />
              </div>

              <CheckboxItem
                label="This is a one-day event"
                checked={oneDayEvent ?? false}
                onChange={() => {
                  const nextValue = !oneDayEvent;

                  setValue("oneDayEvent", nextValue, {
                    shouldValidate: true,
                    shouldDirty: true,
                  });

                  if (nextValue && startDate) {
                    setValue("endDate", startDate, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                  }
                }}
              />

              <SelectField
                name="eventMode"
                label="Event Mode"
                placeholder="Select event mode"
                required
                options={[
                  { label: "Offline", value: "offline" },
                  { label: "Online", value: "online" },
                  { label: "Hybrid", value: "hybrid" },
                ]}
              />
            </div>

            {startDate && endDate && (
              <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <SectionHeading
                  title="Event Timing"
                  description={
                    oneDayEvent
                      ? "Set the start and end time of your event."
                      : "Choose whether the event follows the same timing on every day."
                  }
                />

                {oneDayEvent ? (
                  <div className="grid gap-5 md:grid-cols-2">
                    <TimePickerField
                      name="startTime"
                      label="Start Time"
                      required
                    />

                    <TimePickerField name="endTime" label="End Time" required />
                  </div>
                ) : (
                  <>
                    <CheckboxItem
                      label="Same time on all dates"
                      checked={sameTimeAllDates ?? false}
                      onChange={() =>
                        setValue("sameTimeAllDates", !sameTimeAllDates, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                    />

                    {sameTimeAllDates ? (
                      <div className="mt-5 grid gap-5 md:grid-cols-2">
                        <TimePickerField
                          name="startTime"
                          label="Start Time"
                          required
                        />

                        <TimePickerField
                          name="endTime"
                          label="End Time"
                          required
                        />
                      </div>
                    ) : (
                      <div className="mt-5 space-y-4">
                        {fields.map((field, index) => (
                          <div
                            key={field.id}
                            className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3"
                          >
                            <div>
                              <p className="text-sm font-medium text-slate-700">
                                Day {index + 1}
                              </p>

                              <p className="mt-1 text-sm text-slate-500">
                                {new Date(
                                  dailyTimings[index]?.date ?? "",
                                ).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </p>
                            </div>

                            <TimePickerField
                              name={`dailyTimings.${index}.startTime`}
                              label="Start Time"
                              required
                            />

                            <TimePickerField
                              name={`dailyTimings.${index}.endTime`}
                              label="End Time"
                              required
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
            {isCSClub && eventCategory === "Donation Drive" && (
              <div className="mt-8 border-t border-blue-100 pt-6">
                <SectionHeading
                  title="Donation Collection Schedule"
                  description="Add the dates and timings when volunteers will collect donations. You can select multiple dates and skip weekends or holidays."
                />

                <div className="space-y-4">
                  {donationFields.map((field, index) => (
                    <div
                      key={field.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-slate-800">
                          Collection Slot {index + 1}
                        </h4>

                        <button
                          type="button"
                          onClick={() => removeDonationSlot(index)}
                          className="text-xs font-medium text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="grid gap-5 md:grid-cols-3">
                        <DatePickerField
                          name={`donationCollectionSlots.${index}.date`}
                          label="Collection Date"
                          placeholder="Select date"
                          required
                        />

                        <TimePickerField
                          name={`donationCollectionSlots.${index}.startTime`}
                          label="Start Time"
                          required
                        />

                        <TimePickerField
                          name={`donationCollectionSlots.${index}.endTime`}
                          label="End Time"
                          required
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    appendDonationSlot({
                      date: "",
                      startTime: "",
                      endTime: "",
                    })
                  }
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <span className="text-lg">+</span>
                  Add Another Collection Date
                </button>

                {form.formState.errors.donationCollectionSlots?.message && (
                  <p className="mt-2 text-xs text-red-600">
                    {form.formState.errors.donationCollectionSlots.message}
                  </p>
                )}
              </div>
            )}

            {isCSClub && eventCategory === "Donation Drive" && (
              <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50/40 p-5">
                <SectionHeading
                  title="NGO Visit"
                  description="Specify whether this event includes an NGO visit."
                />

                <CheckboxItem
                  label="Does this event include an NGO Visit?"
                  checked={ngoVisitIncluded ?? false}
                  onChange={() => {
                    const nextValue = !ngoVisitIncluded;

                    setValue("ngoVisitIncluded", nextValue, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });

                    if (!nextValue) {
                      removeNgoVisit();
                    }
                  }}
                />

                {ngoVisitIncluded && (
                  <div className="mt-6 space-y-4">
                    {ngoVisitFields.map((field, index) => (
                      <div
                        key={field.id}
                        className="rounded-2xl border border-slate-200 bg-white p-5"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-slate-800">
                            NGO Visit {index + 1}
                          </h4>

                          <button
                            type="button"
                            onClick={() => removeNgoVisit(index)}
                            className="text-xs font-medium text-red-600 hover:text-red-700"
                          >
                            Remove
                          </button>
                        </div>

                        <div className="grid gap-5 md:grid-cols-3">
                          <DatePickerField
                            name={`ngoVisitSlots.${index}.date`}
                            label="NGO Visit Date"
                            placeholder="Select date"
                            required
                          />

                          <TimePickerField
                            name={`ngoVisitSlots.${index}.startTime`}
                            label="Start Time"
                            required
                          />

                          <TimePickerField
                            name={`ngoVisitSlots.${index}.endTime`}
                            label="End Time"
                            required
                          />
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        appendNgoVisit({
                          date: "",
                          startTime: "",
                          endTime: "",
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                      <span className="text-lg">+</span>
                      Add NGO Visit Date
                    </button>

                    {form.formState.errors.ngoVisitSlots?.message && (
                      <p className="text-xs text-red-600">
                        {form.formState.errors.ngoVisitSlots.message}
                      </p>
                    )}

                    <div className="rounded-xl border border-blue-100 bg-white p-4">
                      <p className="text-sm font-semibold text-slate-800">
                        NGO Visit CS Hours
                      </p>

                      <p className="mt-1 text-xs text-slate-600">
                        Working Day: 5 CS Hours per visit day
                      </p>

                      <p className="mt-1 text-xs text-slate-600">
                        Non-Working Day: 8 CS Hours per visit day
                      </p>

                      <p className="mt-2 text-xs text-amber-700">
                        Working-day classification must follow the approved
                        university calendar. Final allocation is subject to SAL
                        verification.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {(eventMode === "offline" || eventMode === "hybrid") && (
              <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <SectionHeading
                  title="Physical Venue"
                  description="Provide the location where participants will attend."
                />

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
                    placeholder="e.g. Block A, Second Floor"
                  />
                </div>
              </div>
            )}

            {(eventMode === "online" || eventMode === "hybrid") && (
              <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <SectionHeading
                  title="Online Access"
                  description="Provide the online meeting or streaming link."
                />

                <InputField
                  name="meetingLink"
                  label="Meeting / Streaming Link"
                  placeholder="https://meet.google.com/..."
                  required
                />
              </div>
            )}
          </FormSection>

          {/* STEP 3: REGISTRATION & ELIGIBILITY */}

          <FormSection id="registration">
            <FormTitle
              number={3}
              title="Registration & Eligibility"
              description="Configure registration and define who can participate."
              tips={[
                "Registration is optional.",
                "Set a registration window when advance registration is required.",
                "Select all applicable student years or departments.",
              ]}
            />

            <SectionHeading
              title="Registration Settings"
              description="Does this event require advance registration?"
            />

            <div className="flex flex-wrap gap-4">
              <CheckboxItem
                label="Registration Required"
                checked={registrationRequired ?? false}
                onChange={() =>
                  setValue("registrationRequired", !registrationRequired)
                }
              />
            </div>

            {registrationRequired && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <SectionHeading
                  title="Registration Window"
                  description="Define when registrations open and close."
                />

                <div className="grid gap-5 md:grid-cols-2">
                  <DatePickerField
                    name="registrationStartDate"
                    label="Registration Opens"
                    required
                  />

                  <TimePickerField
                    name="registrationStartTime"
                    label="Opening Time"
                  />

                  <DatePickerField
                    name="registrationEndDate"
                    label="Registration Closes"
                    disabled={keepRegistrationOpen}
                  />

                  <TimePickerField
                    name="registrationEndTime"
                    label="Closing Time"
                    disabled={keepRegistrationOpen}
                  />

                  <div className="md:col-span-2">
                    <CheckboxItem
                      label="Keep registration open until just before the event starts"
                      checked={keepRegistrationOpen ?? false}
                      onChange={() =>
                        setValue(
                          "keepRegistrationOpen",
                          !keepRegistrationOpen,
                          {
                            shouldValidate: true,
                            shouldDirty: true,
                          },
                        )
                      }
                    />
                  </div>

                  <InputField
                    name="maximumCapacity"
                    label="Maximum Capacity (Optional)"
                    type="number"
                    placeholder="e.g. 100"
                  />
                </div>
              </div>
            )}

            <div className="mt-8">
              <SectionHeading
                title="Eligibility"
                description="Select the students eligible to participate."
              />

              <div className="mb-5">
                <CheckboxItem
                  label="All University Students"
                  checked={allUniversityStudents ?? false}
                  onChange={() =>
                    setValue("allUniversityStudents", !allUniversityStudents)
                  }
                />
              </div>

              {!allUniversityStudents && (
                <>
                  <p className="mb-3 text-sm font-medium text-slate-700">
                    Eligible Years
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {YEARS.map((year) => (
                      <CheckboxItem
                        key={year.value}
                        label={year.label}
                        checked={selectedYears.includes(year.value)}
                        onChange={() =>
                          toggleArrayValue("eligibleYears", year.value)
                        }
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </FormSection>

          {/* STEP 4: ADDITIONAL DETAILS */}

          <FormSection id="additional-details">
            <FormTitle
              number={4}
              title="CS Hours & Additional Details"
              description="Configure applicable CS Hours, upload event material and provide coordinator details."
              tips={[
                "CS Hours are assigned according to the approved SAL SOP.",
                "Additional CS Hours requests require SAL approval.",
                "Upload the official event poster if available.",
              ]}
            />

            {/* CS HOURS: CONDITIONAL */}

            {isCSClub && (
              <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-6">
                <SectionHeading
                  title="Community Service Hours"
                  description="CS Hours are calculated according to the applicable SAL guidelines."
                />

                <div className="rounded-xl border border-blue-100 bg-white p-4">
                  <p className="text-sm font-medium text-slate-800">
                    Standard CS Hours
                  </p>

                  {standardCSHours !== null ? (
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        As per SAL SOP
                      </span>

                      <span className="text-xl font-bold text-blue-700">
                        {standardCSHours} CS Hours
                      </span>
                    </div>
                  ) : (
                    <p className="mt-2 text-sm font-medium text-amber-700">
                      No standard allocation found. SAL approval is required.
                    </p>
                  )}

                  {requiresSALApproval && (
                    <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                      This category requires SAL approval as per the applicable
                      guidelines.
                    </p>
                  )}
                </div>

                {/* CASE 1: CATEGORY WITHOUT STANDARD SOP ALLOCATION */}
                {standardCSHours === null &&
                  eventCategory !== "Donation Drive" && (
                    <div className="mt-5 space-y-5 rounded-xl border border-amber-200 bg-white p-4">
                      <h4 className="text-sm font-semibold text-slate-800">
                        Request CS Hours Approval
                      </h4>

                      <p className="text-xs leading-relaxed text-slate-500">
                        No standard CS Hours allocation is available for this
                        category. Enter your proposed hours and explain the
                        reason. Your request will automatically be sent to SAL
                        for approval.
                      </p>

                      <InputField
                        name="requestedCSHours"
                        label="Proposed CS Hours"
                        type="number"
                        placeholder="Enter proposed CS Hours"
                        required
                      />

                      <TextAreaField
                        name="csHoursChangeReason"
                        label="Reason for Request"
                        placeholder="Explain the purpose of the event and why these CS Hours are proposed..."
                        required
                        rows={4}
                      />
                    </div>
                  )}

                {/* CASE 2: SOP CATEGORY WITH OPTIONAL CHANGE REQUEST */}
                {standardCSHours !== null && (
                  <div className="mt-6 border-t border-blue-100 pt-5">
                    <CheckboxItem
                      label="Request a change in the standard CS Hours allocation"
                      checked={requestCSHoursChange ?? false}
                      onChange={() => {
                        setValue(
                          "requestCSHoursChange",
                          !requestCSHoursChange,
                          {
                            shouldValidate: true,
                            shouldDirty: true,
                          },
                        );

                        if (requestCSHoursChange) {
                          setValue("requestedCSHours", undefined);
                          setValue("csHoursChangeReason", "");
                        }
                      }}
                    />

                    {requestCSHoursChange && (
                      <div className="mt-5 space-y-5">
                        <InputField
                          name="requestedCSHours"
                          label="Requested CS Hours"
                          type="number"
                          placeholder="Enter requested hours"
                          required
                        />

                        <TextAreaField
                          name="csHoursChangeReason"
                          label="Reason for Change"
                          placeholder="Explain why a change in the standard allocation is required..."
                          required
                          rows={4}
                        />

                        <p className="text-xs text-amber-700">
                          This request will be sent to SAL. The standard
                          allocation remains applicable unless the change is
                          approved.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* DONATION DRIVE: EXISTING DONATION UI */}
                {/* Keep your existing Donation Categories section here unchanged. */}
              </div>
            )}

            {/* ADDITIONAL BENEFITS */}

            <div className="mt-8">
              <SectionHeading
                title="Additional Offers & Benefits"
                description="Mention any additional benefits or facilities available to participants."
              />

              <TextAreaField
                name="additionalBenefits"
                label="Additional Details"
                placeholder="Mention refreshments, learning materials, facilities or other relevant information..."
                rows={4}
              />
            </div>

            {/* UPLOADS */}

            <div className="mt-8">
              <SectionHeading
                title="Event Media & Documents"
                description="Upload the event poster and any relevant supporting documents."
              />

              <div className="grid items-start gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/40 p-4">
                  <UploadZone
                    name="eventPoster"
                    title="Event Poster"
                    subtitle="Upload the official event poster."
                    accept="image/png,image/jpeg,image/webp"
                  />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/40 p-4">
                  <UploadZone
                    name="supportingDocuments"
                    title="Supporting Documents"
                    subtitle="Upload schedules, brochures, rulebooks or other documents."
                    accept=".pdf,.doc,.docx"
                    multiple
                    maxFiles={5}
                  />
                </div>
              </div>
            </div>

            {/* COORDINATORS */}

            <div className="mt-8">
              <SectionHeading
                title="Coordinator Details"
                description="Provide the contact details of the student and faculty coordinators."
              />

              <div className="grid gap-5 md:grid-cols-2">
                <InputField
                  name="studentCoordinatorName"
                  label="Student Coordinator Name"
                  placeholder="Enter full name"
                  required
                />

                <InputField
                  name="studentCoordinatorContact"
                  label="Student Coordinator Contact"
                  placeholder="Enter contact number"
                  type="tel"
                  required
                />

                <InputField
                  name="facultyCoordinatorName"
                  label="Faculty Coordinator Name"
                  placeholder="Enter full name"
                  required
                />

                <InputField
                  name="facultyCoordinatorContact"
                  label="Faculty Coordinator Contact"
                  placeholder="Enter contact number"
                  type="tel"
                  required
                />
              </div>
            </div>

            {/* FINAL CONFIRMATION */}

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  {...form.register("detailsVerified")}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />

                <span>
                  <span className="block text-sm font-medium text-slate-800">
                    I have verified the event details
                  </span>

                  <span className="mt-1 block text-xs text-slate-500">
                    I confirm that the information provided is accurate and
                    ready for submission.
                  </span>
                </span>
              </label>

              {form.formState.errors.detailsVerified && (
                <p className="mt-2 text-xs text-red-600">
                  {form.formState.errors.detailsVerified.message}
                </p>
              )}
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
