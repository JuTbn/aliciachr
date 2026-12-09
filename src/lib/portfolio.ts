export const PORTFOLIO_CATEGORIES = {
  "projets-artistiques": { value: "PROJET_ARTISTIQUE", label: "Projets artistiques" },
  expositions: { value: "EXPOSITION", label: "Expositions" },
  "projets-mediation-eac": { value: "MEDIATION_EAC", label: "Projets Médiations / EAC" },
  "spectacles-vivants": { value: "SPECTACLE_VIVANT", label: "Spectacles vivants" },
} as const;

export type PortfolioKey = keyof typeof PORTFOLIO_CATEGORIES;

export const LABEL_BY_VALUE: Record<string, string> = Object.fromEntries(
  Object.values(PORTFOLIO_CATEGORIES).map((c) => [c.value, c.label])
);