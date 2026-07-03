import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  communityServiceSchema,
  type CommunityServiceFormData,
} from "@/lib/validations/community-service-schema";

export function useCommunityServiceForm() {
  return useForm<CommunityServiceFormData>({
    resolver: zodResolver(communityServiceSchema),

    mode: "onBlur",
    reValidateMode: "onChange",
    criteriaMode: "firstError",

    defaultValues: {
      activityName: "",
      organization: "",
      category: "",
      hours: 0,
      location: "",
      beneficiaries: "",
      startDate: "",
      endDate: "",
      supervisorName: "",
      supervisorEmail: "",
      supervisorPhone: "",
      supervisorDesignation: "",
      description: "",
      certificate: [],
      geoTaggedPhotos: [],
      activityPhotos: [],
    },
  });
}
