export type AchievementCategory =
  | "award"
  | "competition"
  | "publication"
  | "milestone";

export interface AchievementCardData {
  id: string;
  title: string;
  description?: string | null;
  issuer?: string | null;
  awardedAt: string;
  category: AchievementCategory;
  certificateUrl?: string;
  team: Array<{ name: string; id?: string }>;
  project?: { slug: string; title: string };
}
