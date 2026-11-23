"use client";

import { useState, useEffect } from "react";
import UploadZone from "../ui/form/UploadZone";
import FormSection from "@/components/ui/form/FormSection";
import InputField from "@/components/ui/form/InputField";
import SelectField from "@/components/ui/form/SelectField";
import NumberField from "@/components/ui/form/NumberField";
import TextAreaField from "@/components/ui/form/TextAreaField";
import DatePickerField from "@/components/ui/form/DatePickerField";
import FormTitle from "@/components/ui/form/FormTitle";
import FormStepper from "@/components/ui/form/FormStepper";
import { useCommunityServiceForm } from "@/hooks/useCommunityServiceForm";
import { FormProvider } from "react-hook-form";
import type { CommunityServiceFormData } from "@/lib/validations/community-service-schema";
import FormFooter from "@/components/ui/form/FormFooter";

type CommunityServiceProps = {
  onSuccess?: () => void;
};

export default function CommunityService({ onSuccess }: CommunityServiceProps) {
  const [activeStep, setActiveStep] = useState("activity-details");
  const form = useCommunityServiceForm();
  const category = form.watch("category");

  const onSubmit = async (data: CommunityServiceFormData) => {
    try {
      const formData = new FormData();

      formData.append("activityName", data.activityName);
      formData.append("organization", data.organization);
      formData.append("category", data.category);
      formData.append("hours", String(data.hours));
      formData.append("location", data.location);
      formData.append("startDate", data.startDate);
      formData.append("endDate", data.endDate);
      formData.append("supervisorName", data.supervisorName);
      formData.append("description", data.description);
      formData.append("submissionType", "CS");

      if (data.otherCategory) {
        formData.append("otherCategory", data.otherCategory);
      }

      if (data.beneficiaries) {
        formData.append("beneficiaries", data.beneficiaries);
      }

      if (data.supervisorEmail) {
        formData.append("supervisorEmail", data.supervisorEmail);
      }

      if (data.supervisorPhone) {
        formData.append("supervisorPhone", data.supervisorPhone);
      }

      if (data.supervisorDesignation) {
        formData.append("supervisorDesignation", data.supervisorDesignation);
      }

      data.certificate.forEach((file: File) => {
        formData.append("certificate", file);
      });

      data.geoTaggedPhotos.forEach((file: File) => {
        formData.append("geoTaggedPhotos", file);
      });

      data.activityPhotos.forEach((file: File) => {
        formData.append("activityPhotos", file);
      });

      const response = await fetch("/api/submissions", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Submission failed:", result);
        alert(result.error || "Unable to submit your activity.");
        return;
      }

      alert(
        "Your Community Service submission has been submitted successfully!",
      );

      form.reset();
      onSuccess?.();

      window.dispatchEvent(new Event("submissions-updated"));
    } catch (error) {
      console.error("Submission error:", error);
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
              title: "Activity Details",
            },
            {
              id: "verification-details",
              title: "Verification",
            },
            {
              id: "activity-description",
              title: "Description",
            },
            {
              id: "supporting-documents",
              title: "Documents",
            },
          ]}
        />
        <FormSection id="activity-details">
          <FormTitle
            number={1}
            title="Activity Details"
            description="Provide complete information about your community service activity."
            tips={[
              "Use the official activity name.",
              "Mention the exact NGO.",
              "Enter actual hours completed.",
            ]}
          />

          <div className="grid gap-5 md:grid-cols-2">
            <InputField
              name="activityName"
              label="Activity Name"
              placeholder="e.g. Weekend Teaching Program"
              required
            />

            <InputField
              name="organization"
              label="Organization / NGO"
              placeholder="e.g. Smile Foundation"
              required
            />

            <SelectField
              name="category"
              label="Category"
              placeholder="Select category"
              required
              options={[
                { label: "Teaching Activity", value: "teaching" },
                { label: "Plantation Drive", value: "plantation" },
                { label: "Cleanliness Drive", value: "cleanliness" },
                { label: "Blood Donation", value: "blood" },
                { label: "NGO Visit", value: "ngo" },
                { label: "Community Outreach", value: "community" },
                { label: "Volunteer Work", value: "volunteer" },
                { label: "Other", value: "other" },
              ]}
            />
            {category === "other" && (
              <InputField
                name="otherCategory"
                label="Specify Category"
                placeholder="Enter activity category"
                required
              />
            )}

            <NumberField label="Hours Claimed" name="hours" required />

            <InputField
              name="location"
              label="Activity Location"
              placeholder="Search activity location"
              required
            />

            <InputField
              name="beneficiaries"
              label="Approx. Beneficiaries"
              placeholder="e.g. 120 people"
            />

            <DatePickerField
              label="Start Date"
              placeholder="Select start date"
              name="startDate"
              required
            />

            <DatePickerField
              label="End Date"
              placeholder="Select end date"
              name="endDate"
              required
            />
          </div>
        </FormSection>

        <FormSection id="verification-details">
          <FormTitle
            number={2}
            title="Verification Details"
            description="Provide the coordinator or supervisor details to help mentors verify your community service activity."
            tips={[
              "Use the official coordinator or supervisor's details whenever possible.",
              "Providing an official email helps speed up verification.",
              "Ensure the contact number is active in case mentors need to verify the activity.",
            ]}
          />

          <div className="grid gap-5 md:grid-cols-2">
            <InputField
              name="supervisorName"
              label="Coordinator / Supervisor Name"
              placeholder="e.g. Rahul Sharma"
              required
            />

            <InputField
              name="supervisorEmail"
              label="Official Email"
              type="email"
              placeholder="e.g. rahul@smilefoundation.org"
              //helperText="Optional but recommended for faster verification."
            />

            <InputField
              name="supervisorPhone"
              label="Contact Number"
              type="tel"
              placeholder="e.g. +91 98765 43210"
              //helperText="Optional"
            />

            <InputField
              name="supervisorDesignation"
              label="Designation"
              placeholder="e.g. Volunteer Coordinator"
              //helperText="Optional"
            />
          </div>
        </FormSection>

        <FormSection id="activity-description">
          <FormTitle
            number={3}
            title="Activity Description"
            description="Describe your contribution, responsibilities, and the impact of your community service activity."
            tips={[
              "Clearly explain your role during the activity.",
              "Mention the impact created or beneficiaries served.",
              "Ensure your description matches the uploaded documents.",
            ]}
          />

          <TextAreaField
            name="description"
            label="Activity Description"
            placeholder="Example: Volunteered as a teaching assistant at Smile Foundation where I conducted weekend mathematics and English classes for underprivileged children. Assisted in organizing educational activities, mentoring students, and improving classroom engagement. Approximately 120 students benefited from the program."
            required
            maxLength={1000}
            rows={8}
            //helperText="Describe what you did, your responsibilities, and the overall impact of the activity."
          />
        </FormSection>

        <FormSection id="supporting-documents">
          <FormTitle
            number={4}
            title="Supporting Documents"
            description="Upload all required documents to help mentors verify your community service activity."
            tips={[
              "Upload clear and readable documents only.",
              "Geo-tagged photos help verify the activity location.",
              "Ensure uploaded documents match the submitted description.",
            ]}
          />

          <div className="grid gap-6 xl:grid-cols-3">
            <UploadZone
              name="certificate"
              title="Certificate / Official Proof"
              subtitle="PDF, JPG, PNG • Maximum 1 file"
              accept=".pdf,.jpg,.jpeg,.png"
              required
              multiple={false}
              maxFiles={1}
            />

            <UploadZone
              name="geoTaggedPhotos"
              title="Geo-tagged Photos"
              subtitle="Maximum 2 images"
              accept="image/*"
              required
              multiple
              maxFiles={2}
            />

            <UploadZone
              name="activityPhotos"
              title="Activity Photos"
              subtitle="Maximum 2 images"
              accept="image/*"
              required
              multiple
              maxFiles={2}
            />
          </div>
        </FormSection>
        <FormFooter submitText="Submit Community Service Form" />
      </form>
    </FormProvider>
  );
}
