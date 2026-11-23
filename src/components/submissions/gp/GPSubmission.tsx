"use client";

import { useEffect, useState } from "react";

import { FormProvider } from "react-hook-form";

import { useGPForm } from "@/hooks/useGPForm";

import type { GPFormData } from "@/lib/validations/gp-schema";

import FormStepper from "@/components/ui/form/FormStepper";
import FormSection from "@/components/ui/form/FormSection";
import FormTitle from "@/components/ui/form/FormTitle";
import FormFooter from "@/components/ui/form/FormFooter";

import InputField from "@/components/ui/form/InputField";
import SelectField from "@/components/ui/form/SelectField";
import DatePickerField from "@/components/ui/form/DatePickerField";
import TextAreaField from "@/components/ui/form/TextAreaField";
import UploadZone from "@/components/ui/form/UploadZone";
import { GP_ACTIVITY_TYPES } from "@/lib/gp/activity-config";
import NumberField from "@/components/ui/form/NumberField";

const ACTIVITY_LAYOUT = {
  "Online Course": "learning",
  Certification: "learning",
  Bootcamp: "learning",

  "Startup Program": "startup",
  Incubation: "startup",

  Internship: "internship",

  "Research Project": "research",

  Hackathon: "technical",
  Workshop: "technical",
  Conference: "technical",
  Competition: "technical",
  "Technical Event": "technical",

  "Sports Event": "sports",
  "Cultural Event": "sports",
  Performance: "sports",

  "Dean's List": "deans",

  Other: "other",
} as const;

type GPSubmissionProps = {
  category: "upskilling" | "technical" | "sports";
  onSuccess?: () => void;
};

export default function GPSubmission({
  category,
  onSuccess,
}: GPSubmissionProps) {
  const form = useGPForm();
  const activityType = form.watch("activityType");
  const activityLayout = activityType
    ? ACTIVITY_LAYOUT[activityType as keyof typeof ACTIVITY_LAYOUT]
    : undefined;

  const [activeStep, setActiveStep] = useState("activity-details");

  const onSubmit = async (data: GPFormData) => {
    try {
      const formData = new FormData();

      formData.append("submissionType", "GP");
      formData.append("category", category);

      formData.append("activityTitle", data.activityTitle);
      formData.append("organization", data.organization);
      formData.append("activityType", data.activityType);
      formData.append("location", data.location);
      formData.append("role", data.role);
      formData.append("startDate", data.startDate);
      formData.append("endDate", data.endDate);
      formData.append("description", data.description);

      // Optional / dynamic fields
      if (data.credentialUrl) {
        formData.append("credentialUrl", data.credentialUrl);
      }

      if (data.currentStage) {
        formData.append("currentStage", data.currentStage);
      }

      if (data.internshipMode) {
        formData.append("internshipMode", data.internshipMode);
      }

      if (data.stipend) {
        formData.append("stipend", data.stipend);
      }

      if (data.researchDomain) {
        formData.append("researchDomain", data.researchDomain);
      }

      if (data.researchStatus) {
        formData.append("researchStatus", data.researchStatus);
      }

      if (data.projectName) {
        formData.append("projectName", data.projectName);
      }

      if (data.sportName) {
        formData.append("sportName", data.sportName);
      }

      if (data.sportsLevel) {
        formData.append("sportsLevel", data.sportsLevel);
      }

      if (data.eventCategory) {
        formData.append("eventCategory", data.eventCategory);
      }

      if (data.semester) {
        formData.append("semester", data.semester);
      }

      if (data.cgpa) {
        formData.append("cgpa", data.cgpa);
      }

      if (data.otherActivityType) {
        formData.append("otherActivityType", data.otherActivityType);
      }

      if (data.achievement) {
        formData.append("achievement", data.achievement);
      }

      // Certificate
      data.certificate.forEach((file: File) => {
        formData.append("certificate", file);
      });

      // Supporting documents
      if (Array.isArray(data.supportingDocuments)) {
        data.supportingDocuments.forEach((file: File) => {
          if (file instanceof File) {
            formData.append("supportingDocuments", file);
          }
        });
      }

      // Activity photos
      data.activityPhotos.forEach((file: File) => {
        formData.append("activityPhotos", file);
      });

      // Send to backend
      const response = await fetch("/api/submissions", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("GP submission failed:", result);
        alert(result.error || "Unable to submit your activity.");
        return;
      }

      alert(
        "Your General Proficiency submission has been submitted successfully!",
      );

      form.reset();
      onSuccess?.();

      window.dispatchEvent(new Event("submissions-updated"));
    } catch (error) {
      console.error("GP submission error:", error);
    }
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormStepper
          activeStep={activeStep}
          steps={[
            {
              id: "activity-details",
              title: "Activity",
            },
            {
              id: "description",
              title: "Description",
            },
            {
              id: "documents",
              title: "Documents",
            },
          ]}
        />
        <FormSection id="activity-details">
          <FormTitle
            number={1}
            title="Activity Details"
            description="Provide the basic information about your activity."
            tips={[
              "Use the official event or activity name.",
              "Mention the organizing institution or platform.",
              "Choose the correct activity type.",
            ]}
          />

          <div className="grid gap-5 md:grid-cols-2">
            <InputField
              name="activityTitle"
              label="Activity Title"
              placeholder="e.g. Smart India Hackathon 2026"
              required
            />

            <InputField
              name="organization"
              label="Organizer / Institution"
              placeholder="e.g. Ministry of Education"
              required
            />

            <SelectField
              name="activityType"
              label="Activity Type"
              placeholder="Select activity type"
              required
              options={GP_ACTIVITY_TYPES[category].map((item) => ({
                label: item,
                value: item,
              }))}
            />

            {/* Dynamic fields */}
            {(activityType === "Online Course" ||
              activityType === "Certification") && (
              <InputField
                name="credentialUrl"
                label="Credential URL"
                placeholder="https://..."
                required
              />
            )}

            {activityType === "Incubation" && (
              <SelectField
                name="currentStage"
                label="Current Stage"
                placeholder="Select current stage"
                required
                options={[
                  { label: "Idea Stage", value: "idea" },
                  { label: "Prototype", value: "prototype" },
                  { label: "MVP", value: "mvp" },
                  { label: "Startup Registered", value: "registered" },
                ]}
              />
            )}

            {activityType === "Internship" && (
              <>
                <SelectField
                  name="internshipMode"
                  label="Internship Mode"
                  placeholder="Select mode"
                  required
                  options={[
                    { label: "Offline", value: "offline" },
                    { label: "Online", value: "online" },
                    { label: "Hybrid", value: "hybrid" },
                  ]}
                />

                <InputField
                  name="stipend"
                  label="Stipend"
                  placeholder="Optional"
                  type="number"
                />
              </>
            )}

            {activityType === "Research Project" && (
              <>
                <InputField
                  name="researchDomain"
                  label="Research Domain"
                  placeholder="e.g. Artificial Intelligence"
                  required
                />

                <SelectField
                  name="researchStatus"
                  label="Research Status"
                  placeholder="Select status"
                  required
                  options={[
                    { label: "Ongoing", value: "ongoing" },
                    { label: "Submitted", value: "submitted" },
                    { label: "Published", value: "published" },
                    { label: "Presented", value: "presented" },
                  ]}
                />
              </>
            )}

            {(activityType === "Hackathon" ||
              activityType === "Technical Event") && (
              <>
                <InputField
                  name="projectName"
                  label="Project Name"
                  placeholder="e.g. AI-Based Crop Disease Detection"
                  required
                />

                <InputField
                  name="achievement"
                  label="Achievement"
                  placeholder="Winner, Finalist, Participation..."
                />
              </>
            )}

            {activityType === "Sports Event" && (
              <>
                <InputField
                  name="sportName"
                  label="Sports Name"
                  placeholder="e.g. Basketball"
                  required
                />

                <SelectField
                  name="sportsLevel"
                  label="Level"
                  placeholder="Select level"
                  required
                  options={[
                    { label: "Inter College", value: "inter-college" },
                    { label: "University", value: "university" },
                    { label: "State", value: "state" },
                    { label: "National", value: "national" },
                    { label: "International", value: "international" },
                  ]}
                />

                <InputField
                  name="achievement"
                  label="Achievement"
                  placeholder="Winner, Runner Up, Participation"
                />
              </>
            )}

            {activityType === "Cultural Event" && (
              <>
                <InputField
                  name="eventCategory"
                  label="Category"
                  placeholder="Dance, Music, Theatre..."
                  required
                />

                <InputField
                  name="achievement"
                  label="Achievement"
                  placeholder="Winner, Participation..."
                />
              </>
            )}

            {activityType === "Dean's List" && (
              <>
                <SelectField
                  name="semester"
                  label="Semester"
                  placeholder="Select semester"
                  required
                  options={[
                    { label: "Semester 1", value: "1" },
                    { label: "Semester 2", value: "2" },
                    { label: "Semester 3", value: "3" },
                    { label: "Semester 4", value: "4" },
                    { label: "Semester 5", value: "5" },
                    { label: "Semester 6", value: "6" },
                    { label: "Semester 7", value: "7" },
                    { label: "Semester 8", value: "8" },
                    { label: "Semester 9", value: "9" },
                    { label: "Semester 10", value: "10" },
                  ]}
                />

                <InputField
                  name="cgpa"
                  label="CGPA"
                  placeholder="e.g. 9.52"
                  type="number"
                  required
                />
              </>
            )}

            {activityType === "Other" && (
              <InputField
                name="otherActivityType"
                label="Specify Activity Type"
                placeholder="Enter activity type"
                required
              />
            )}

            <InputField
              name="location"
              label="Location"
              placeholder="e.g. Gurugram"
              required
            />

            <InputField
              name="role"
              label="Role / Participation"
              placeholder="e.g. Team Leader, Volunteer, Participant"
              required
            />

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
          </div>
        </FormSection>

        <FormSection id="description">
          <FormTitle
            number={2}
            title="Activity Description"
            description="Provide a brief summary of your participation, responsibilities, achievements, or learning outcomes."
            tips={[
              "Clearly explain your contribution.",
              "Mention awards or achievements if applicable.",
              "Ensure the description matches the uploaded proof.",
            ]}
          />

          <TextAreaField
            name="description"
            label="Description"
            placeholder="Example: Participated in Smart India Hackathon 2026 as the backend developer. Designed REST APIs using FastAPI, collaborated with a four-member team, and reached the final evaluation round..."
            rows={8}
            maxLength={1000}
            required
          />
        </FormSection>

        <FormSection id="documents">
          <FormTitle
            number={3}
            title="Supporting Documents"
            description="Upload supporting documents related to this activity."
            tips={[
              "Upload the official certificate whenever available.",
              "Additional documents can include result sheets, offer letters, or participation proof.",
              "Images should clearly show the activity.",
            ]}
          />

          <div className="grid gap-6 xl:grid-cols-3">
            <UploadZone
              name="certificate"
              title="Certificate / Proof"
              subtitle="PDF, JPG, PNG • Maximum 1 file"
              accept=".pdf,.jpg,.jpeg,.png"
              required
              multiple={false}
              maxFiles={1}
            />

            <UploadZone
              name="supportingDocuments"
              title="Supporting Documents"
              subtitle="Optional • Maximum 2 files"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
              maxFiles={2}
            />

            <UploadZone
              name="activityPhotos"
              title="Activity Images(Geo-tagged)"
              subtitle="Optional • Maximum 2 images"
              accept="image/*"
              required
              multiple
              maxFiles={2}
            />
          </div>
        </FormSection>
        <FormFooter submitText="Submit General Proficiency" />
      </form>
    </FormProvider>
  );
}
