"use client";

import { useState } from "react";

import {
  HeartHandshake,
  Award,
  ArrowRight,
  Clock3,
  CheckCircle2,
} from "lucide-react";
import CommunityServiceForm from "@/components/submissions/CommunityServiceForm";
import GPSelection from "@/components/submissions/GPSelection";
import GPSubmission from "@/components/submissions/gp/GPSubmission";
import SubmissionModal from "@/components/modal/SubmissionModal";
import RecentSubmissions from "@/components/submissions/RecentSubmissions";

export default function SubmissionsPage() {
  const [selectedType, setSelectedType] = useState<"cs" | "gp" | null>(null);
  const [gpCategory, setGpCategory] = useState<
    "upskilling" | "technical" | "sports" | null
  >(null);
  const [openCS, setOpenCS] = useState(false);
  const [openGP, setOpenGP] = useState(false);
  return (
    <div className=" space-y-5">
      {/* Header */}

      <div>
        <h1 className="text-2xl font-bold text-slate-950">
          External Submissions
        </h1>

        <p className="mt-1 text-slate-600">
          Submit external activities, certifications, achievements, community
          service records and supporting documents for institutional review.
        </p>
      </div>

      {/* Submission Types */}

      <div className="grid items-start gap-4 lg:grid-cols-2">
        {/* CS */}

        <button
          onClick={() => setOpenCS(true)}
          className="
            group
            h-[240px]
            rounded-[32px]
            
            border
            border-slate-200

            bg-white

            p-5

            text-left

            shadow-sm

            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-xl
          "
        >
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl

              bg-blue-100
            "
          >
            <HeartHandshake size={30} className="text-blue-600" />
          </div>

          <h2 className="mt-4 text-xl font-bold text-slate-950">
            Community Service
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Submit NGO work, social impact initiatives, environmental drives,
            teaching activities, blood donation campaigns and other verified
            community service contributions.
          </p>

          <div
            className="
              mt-6

              flex
              items-center
              gap-2

              font-medium
              text-blue-600
            "
          >
            Start Submission
            <ArrowRight
              size={18}
              className="
                transition-transform
                group-hover:translate-x-1
              "
            />
          </div>
        </button>

        {/* GP */}

        <button
          onClick={() => {
            setSelectedType("gp");
            setGpCategory(null);
          }}
          className="
            group
            h-[240px]
            rounded-[32px]

            border
            border-slate-200

            bg-white

            p-5

            text-left

            shadow-sm

            transition-all
            duration-300

            hover:-translate-y-1
            hover:shadow-xl
          "
        >
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center

              rounded-2xl

              bg-violet-100
            "
          >
            <Award size={30} className="text-violet-600" />
          </div>

          <h2 className="mt-4 text-xl font-bold text-slate-950">
            General Proficiency
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Submit technical certifications, online courses, hackathons,
            leadership activities, incubation work, sports participation,
            cultural achievements and awards.
          </p>

          <div
            className="
              mt-6

              flex
              items-center
              gap-2

              font-medium
              text-violet-600
            "
          >
            Start Submission
            <ArrowRight
              size={18}
              className="
                transition-transform
                group-hover:translate-x-1
              "
            />
          </div>
        </button>
      </div>

      {selectedType === "gp" && !gpCategory && (
        <GPSelection
          onSelect={(category) => {
            setGpCategory(category);
            setOpenGP(true);
          }}
        />
      )}

      {/* Recent Submissions */}

      <RecentSubmissions />
      <SubmissionModal
        open={openCS}
        onClose={() => setOpenCS(false)}
        title="Community Service Submission"
        subtitle="Submit community service activities for mentor verification."
      >
        <CommunityServiceForm />
      </SubmissionModal>
      <SubmissionModal
        open={openGP}
        onClose={() => {
          setOpenGP(false);
          setGpCategory(null);
        }}
        title="General Proficiency Submission"
        subtitle="Submit your activity for mentor verification."
      >
        <GPSubmission category={gpCategory!} />{" "}
      </SubmissionModal>
    </div>
  );
}
