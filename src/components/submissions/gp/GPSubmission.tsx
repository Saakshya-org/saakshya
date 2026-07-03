"use client";

type GPSubmissionProps = {
  category: "upskilling" | "technical" | "sports";
};

export default function GPSubmission({ category }: GPSubmissionProps) {
  return (
    <div className="space-y-8">
      {/* Activity Details */}

      <div>Activity Details Section</div>

      {/* Category Specific */}

      <div>Category Details Section ({category})</div>

      {/* Description */}

      <div>Description Section</div>

      {/* Documents */}

      <div>Documents Section</div>
    </div>
  );
}
