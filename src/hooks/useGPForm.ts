import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { gpSchema, GPFormData } from "@/lib/validations/gp-schema";

export function useGPForm() {
  return useForm<GPFormData>({
    resolver: zodResolver(gpSchema),

    mode: "onChange",

    defaultValues: {
      // Common Fields
      activityTitle: "",
      organization: "",
      activityType: "",
      location: "",
      role: "",
      startDate: "",
      endDate: "",

      // Description
      description: "",

      // Documents
      certificate: undefined,
      supportingDocuments: undefined,
      activityPhotos: undefined,

      // Dynamic Fields
      credentialUrl: "",

      currentStage: "",

      internshipMode: "",
      stipend: "",

      researchDomain: "",
      researchStatus: "",

      projectName: "",

      sportName: "",
      sportsLevel: "",

      eventCategory: "",

      semester: "",
      cgpa: "",

      otherActivityType: "",

      achievement: "",
    },
  });
}
