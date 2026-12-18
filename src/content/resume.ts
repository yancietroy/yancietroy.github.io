// Mirrors ../troy-job-search/resume/content.mjs. Update both when the résumé changes.
export const experience = [
  {
    company: "GroceryBudget & Fifi (own products)",
    role: "Product Designer",
    where: "Remote",
    period: "Apr 2025 to now",
    points: [
      "Designed two consumer mobile apps from first flows to App Store launch: research, information architecture, UI, design system, onboarding and subscription.",
      "Grew GroceryBudget to 30,000+ users and #1 in US App Store search for \"grocery budget\" with no paid acquisition.",
    ],
  },
  {
    company: "Velaro",
    role: "Product Designer",
    where: "USA, remote",
    period: "Nov 2023 to May 2026",
    points: [
      "Owned design-to-ship for core platform surfaces (admin, inbox, chat widget), from Figma spec to production with engineering.",
      "Designed IVR, sentiment analysis, workflow automation and the AI chatbot builder end to end.",
      "Built and maintained a Tailwind-based design system adopted across the platform.",
      "Wrote requirements and acceptance criteria for the features I designed and reviewed builds against the Figma spec before release.",
    ],
  },
  {
    company: "GrowthBox",
    role: "Product Designer",
    where: "Australia, remote",
    period: "Jun to Nov 2023",
    points: [
      "Designed core workflows for Allie, an analytics platform for clinic managers.",
      "Ran user research and turned findings into design changes and Figma specs for engineering.",
    ],
  },
] as const;

export const education = { degree: "BS Information Technology", school: "Jose Rizal University", year: "2023" } as const;
