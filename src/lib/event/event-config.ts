// ============================================================
// 1. ALL CLUBS – MASTER REFERENCE
// ============================================================

export const ALL_CLUBS = [
  "Club Aashayen",
  "Abhimanch - Theatre Club",
  "Eklavya Club",
  "National Service Scheme NCU (NSS)",
  "Youth Red Cross Club",
  "Encore - Music Club",
  "Dancescape- Dance Club",
  "Spic Macay NCU Chapter",
  "Lumiere - Photography Club",
  "Yukti",
  "Unnat Bharat Abhiyan (UBA)",
  "Ek Bharat Shreshtha Bharat (EBSB)",
  "Yoga Club",
  "La Manière - The Fashion Club",
  "Enactus NCU (CS Wing)",
  "The Hood Club",
  "Programmers club",
  "Sehyog Club",
  "Google Developers Students Club (GDSC)",
  "Club Udaan",
  "IEEE Humanitarian Activity Committee (HAC)",
  "Run-A-Thonia",
  "SOCER",
  "CloudIOT",
  "Brainstorming Club",
  "The Quantum Club",
  "Success Mantra",
  "Abhivyakt Club",
  "Cascade",
  "Rotaract Club (RacNCU)",
  "Legal Aid Society",
  "Constitutional Law Club",
  "The Sapient Club",
  "Creator’s Garage",
  "Chetna Club",
  "Researcher's Club",
  "Club Alumnate",
  "Natural Resources Sustainability Club (NRSC)",
  "Robotics Club",
  "Manovriti- Psychology Club",
  "Human Resource Club",
  "Vittudyog- The Finance Club",
  "E-Cell Club",
  "The Awakening Community Service Club",
  "The Economic Collective",
  "Exuberance Club",
  "Marketing Marvels",
  "HRdiya Club",
  "Minerva - The Quizzing Club",
  "Mathemactive Club",
  "Prayaas Club",
  "Innovate to Elevate",
  "The Puzzle Club",
  "Women in STEM",
  "The Game Smiths Club",
  "Club ChitraVerse",
] as const;

// ============================================================
// 2. OFFICIAL CS CLUBS – 18 CLUBS
// ============================================================

export const CS_CLUBS = [
  "Club Aashayen",
  "Eklavya Club",
  "National Service Scheme NCU (NSS)",
  "Youth Red Cross Club",
  "Yukti",
  "Unnat Bharat Abhiyan (UBA)",
  "Ek Bharat Shreshtha Bharat (EBSB)",
  "Enactus NCU (CS Wing)",
  "Sehyog Club",
  "Club Udaan",
  "IEEE Humanitarian Activity Committee (HAC)",
  "Rotaract Club (RacNCU)",
  "Legal Aid Society",
  "Chetna Club",
  "Manovriti- Psychology Club",
  "The Awakening Community Service Club",
  "Prayaas Club",
  "Natural Resources Sustainability Club (NRSC)",
] as const;

// ============================================================
// 3. GP CLUBS – AUTOMATICALLY DERIVED
// ============================================================

const CS_CLUB_SET = new Set<string>(CS_CLUBS);

export const GP_CLUBS = ALL_CLUBS.filter((club) => !CS_CLUB_SET.has(club));

// ============================================================
// 4. EVENT CATEGORIES – SINGLE CATEGORY DROPDOWN
// ============================================================

export const EVENT_CATEGORIES = [
  // Community Service / Outreach
  "Extension & Outreach",
  "NGO Visit",
  "Village Visit",
  "Plantation Drive",
  "Cleanliness Drive",
  "Donation Drive",

  // Awareness & Learning
  "Seminar / Awareness Session",
  "Workshop",
  "Career Counselling",
  "Academic",
  "Industrial Visit",

  // Competitions & Activities
  "Quiz",
  "Games",
  "SDG-Based Game",
  "Competition",
  "Hackathon",

  // University Activities
  "Cultural",
  "Sports",
  "Conference",
  "Collaborative Activity",
  "Alumni Contributes",

  // Other
  "Technical",
  "Non-Technical",
  "Capacity Development & Skills Enhancement",
  "Faculty Development Programme",
  "Management Development Programme",
  "Staff Development Programme",
  "IRO Activities",
  "Others",
] as const;

// ============================================================
// 5. EVENT MODES
// ============================================================

export const EVENT_MODES = [
  { label: "Offline", value: "OFFLINE" },
  { label: "Online", value: "ONLINE" },
  { label: "Hybrid", value: "HYBRID" },
] as const;

// ============================================================
// 6. ELIGIBLE AUDIENCE
// ============================================================

export const ELIGIBLE_AUDIENCES = [
  { label: "First Year Students", value: "FIRST_YEAR" },
  { label: "Second Year Students", value: "SECOND_YEAR" },
  { label: "Third Year Students", value: "THIRD_YEAR" },
  { label: "Fourth Year Students", value: "FOURTH_YEAR" },
  { label: "Fifth Year Students", value: "FIFTH_YEAR" },
  { label: "All University Students", value: "ALL_STUDENTS" },
] as const;

// ============================================================
// 7. CS HOURS – SOP ACTIVITY ALLOCATIONS
// ============================================================

export const CS_HOURS_ACTIVITIES = [
  {
    id: "INNOVATIVE_SOLUTION",
    label: "Innovative Solution Competition",
    hours: 3,
  },
  {
    id: "QUIZ",
    label: "Quiz",
    hours: 2,
  },
  {
    id: "SDG_GAME",
    label: "SDG-Based Game",
    hours: 2,
    perUnit: true,
  },
  {
    id: "MEME_POSTER_REEL",
    label: "Meme / Poster / Reel Competition",
    hours: 3,
  },
  {
    id: "ESSAY",
    label: "Essay Writing",
    hours: 3,
  },
  {
    id: "QUOTE_WRITING",
    label: "Quote Writing Activity",
    hours: 2,
  },
  {
    id: "FILM_SCREENING",
    label: "Film Screening",
    hours: 2,
  },
  {
    id: "GROUP_DISCUSSION",
    label: "Group Discussion / Debate",
    hours: 3,
  },
  {
    id: "SEMINAR",
    label: "Awareness Session / Seminar / Expert Talk",
    hours: 4,
    requiresSALApproval: true,
  },
  {
    id: "WELLNESS",
    label: "Meditation / Wellness Session / Yoga",
    hours: 3,
  },
  {
    id: "PLANTATION",
    label: "Plantation Drive",
    hours: 4,
  },
  {
    id: "CLEANLINESS",
    label: "Cleanliness Drive",
    hours: 8,
  },
] as const;

// ============================================================
// 8. EXTERNAL / OFF-CAMPUS EVENT ALLOCATIONS
// ============================================================

export const EXTERNAL_EVENT_HOURS = {
  WORKING_DAY: 5,
  NON_WORKING_DAY: 8,
} as const;

// NGO Visit and Village Visit use the same
// working-day / non-working-day allocation.

export const EXTERNAL_EVENT_CATEGORIES = [
  "NGO Visit",
  "Village Visit",
] as const;

// ============================================================
// 9. DONATION DRIVE CONFIGURATION
// ============================================================

export const DONATION_CATEGORIES = [
  {
    id: "FOOD",
    label: "Food Items",
    hoursPerItem: 1,
    maximumHours: 10,
    maximumItems: 10,
    guideline:
      "Food items are eligible for 1 CS Hour per item, subject to the maximum limit.",
  },
  {
    id: "STATIONERY",
    label: "Stationery Kits / Packets",
    hoursPerItem: 2,
    maximumHours: 10,
    maximumItems: 10,
    guideline:
      "Only complete stationery kits or packets are accepted. Individual pens, pencils and erasers are not eligible.",
  },
  {
    id: "CLOTHES",
    label: "Clothes",
    hoursPerItem: 2,
    maximumHours: 10,
    maximumItems: 10,
    guideline: "Clothes must be clean, wearable and in good condition.",
  },
  {
    id: "TOYS",
    label: "Toys",
    hoursPerItem: 2,
    maximumHours: 10,
    maximumItems: 10,
    guideline:
      "Eligible donated toys are counted according to the approved donation guidelines.",
  },
  {
    id: "HEALTH_HYGIENE",
    label: "Health & Hygiene Items",
    hoursPerItem: 3,
    maximumHours: 15,
    maximumItems: 5,
    guideline: "All health and hygiene products must be sealed and unopened.",
  },
] as const;

// ============================================================
// 10. DONATION DRIVE MANDATORY GUIDELINES
// ============================================================

export const DONATION_DRIVE_RULES = [
  "A volunteer must remain present at the donation collection box throughout the collection period.",
  "Donation boxes must never be left unattended.",
  "Donations must be received in the presence of a volunteer.",
  "Participant details and signatures must be recorded during collection.",
  "Donation items must undergo verification before CS Hours are allocated.",
] as const;

// ============================================================
// 11. POST-EVENT WINNER BONUS
// ============================================================

export const WINNER_BONUS_HOURS = {
  FIRST: 3,
  SECOND: 2,
  THIRD: 1,
} as const;

// ============================================================
// 12. POST-EVENT ORGANISING TEAM ALLOCATION
// ============================================================

export const ORGANIZING_TEAM_CS_HOURS = [
  {
    id: "EVENT_COORDINATOR",
    label: "Event Coordinator",
    hours: 2,
  },
  {
    id: "CONTENT",
    label: "Content",
    hours: 2,
  },
  {
    id: "GRAPHIC_DESIGN",
    label: "Graphic Designing",
    hours: 3,
  },
  {
    id: "VIDEO_EDITING",
    label: "Reel / Video Editing",
    hours: 4,
  },
  {
    id: "DONATION_VOLUNTEER",
    label: "Donation Box Volunteer",
    hours: 2,
    perHour: true,
    maximumHours: 5,
  },
  {
    id: "CORE_TEAM",
    label: "Core Team",
    hours: 5,
  },
  {
    id: "HEADS",
    label: "Heads",
    hours: 3,
  },
] as const;

// ============================================================
// 13. SAL APPROVAL CONFIGURATION
// ============================================================

export const SAL_APPROVAL_TRIGGERS = [
  "SEMINAR",
  "DONATION_DRIVE",
  "EXTERNAL_EVENT",
  "NON_STANDARD_CS_ALLOCATION",
] as const;

// ============================================================
// 14. SOP-BASED CS HOURS CALCULATOR
// ============================================================

export type EventAllocationInput = {
  category: string;
  isWorkingDay: boolean;
  isCSClub: boolean;
  sdgGameCount?: number;
};

export type EventSOPAllocation = {
  hours: number | null;
  requiresSALApproval: boolean;
};

export function getEventSOPAllocation(
  category: string,
  isWorkingDay: boolean,
  isCSClub: boolean,
  sdgGameCount = 1,
): EventSOPAllocation {
  if (!isCSClub) {
    return {
      hours: null,
      requiresSALApproval: false,
    };
  }

  // External / off-campus activities
  if (
    EXTERNAL_EVENT_CATEGORIES.includes(
      category as (typeof EXTERNAL_EVENT_CATEGORIES)[number],
    )
  ) {
    return {
      hours: isWorkingDay
        ? EXTERNAL_EVENT_HOURS.WORKING_DAY
        : EXTERNAL_EVENT_HOURS.NON_WORKING_DAY,
      requiresSALApproval: true,
    };
  }

  // Donation hours are calculated separately after verification.
  if (category === "Donation Drive") {
    return {
      hours: null,
      requiresSALApproval: true,
    };
  }

  // Match the Create Event dropdown labels with SOP activities.
  const categoryToActivity: Record<string, string> = {
    Seminar: "SEMINAR",
    "Seminar / Awareness Session": "SEMINAR",
    Quiz: "QUIZ",
    "SDG Game": "SDG_GAME",
    "SDG-Based Game": "SDG_GAME",
    "Plantation Drive": "PLANTATION",
    "Cleanliness Drive": "CLEANLINESS",
    "Meditation / Yoga / Wellness": "WELLNESS",
    "Film Screening": "FILM_SCREENING",
    "Group Discussion / Debate": "GROUP_DISCUSSION",
  };

  const activityId = categoryToActivity[category];

  if (!activityId) {
    return {
      hours: null,
      requiresSALApproval: true,
    };
  }

  const activity = CS_HOURS_ACTIVITIES.find(
    (item) => item.id === activityId,
  );

  if (!activity) {
    return {
      hours: null,
      requiresSALApproval: true,
    };
  }

  const hours =
    "perUnit" in activity && activity.perUnit
      ? activity.hours * Math.max(1, sdgGameCount)
      : activity.hours;

  return {
    hours,
    requiresSALApproval:
      "requiresSALApproval" in activity &&
      activity.requiresSALApproval === true,
  };
}

export function calculateCSHours({
  category,
  isWorkingDay,
  isCSClub,
  sdgGameCount = 1,
}: EventAllocationInput): number | null {
  return getEventSOPAllocation(
    category,
    isWorkingDay,
    isCSClub,
    sdgGameCount,
  ).hours;
}

// ============================================================
// 15. CS HOURS REQUEST / APPROVAL STATUS
// ============================================================

export const CS_HOURS_REQUEST_STATUS = {
  NOT_REQUIRED: "NOT_REQUIRED",
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const;

// ============================================================
// 16. MULTI-DAY EVENT TIMING
// ============================================================

export const EVENT_TIMING_OPTIONS = [
  {
    label: "Same Time on All Dates",
    value: "SAME_TIME",
  },
  {
    label: "Different Time for Each Date",
    value: "DIFFERENT_TIME",
  },
] as const;
