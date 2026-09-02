// Content for the "Overview — Astra Console" screen, transcribed from the
// Astra Workflow File (Figma node 110-3273, "No Code Connect Console").
//
// Same data as the Code Connect Test App — but the types here are local, not
// imported from the design system, because this app has no design system.

export type ProjectStatus = "active" | "review" | "blocked" | "done";

export interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  progress: number;
  team: string[]; // avatar initials
}

export const recentProjects: Project[] = [
  {
    id: "AST-104",
    name: "Design system rollout",
    client: "Acme Corp",
    status: "active",
    progress: 72,
    team: ["AC", "BR", "CN"],
  },
  {
    id: "AST-098",
    name: "Mobile onboarding revamp",
    client: "Northwind",
    status: "review",
    progress: 90,
    team: ["AC", "BR", "CN"],
  },
  {
    id: "AST-112",
    name: "Billing dashboard v2",
    client: "Globex",
    status: "blocked",
    progress: 34,
    team: ["AC", "BR", "CN"],
  },
  {
    id: "AST-087",
    name: "Marketing site refresh",
    client: "Initech",
    status: "done",
    progress: 100,
    team: ["AC", "BR", "CN"],
  },
];

export type StatIcon = "layers" | "eye" | "x-circle" | "checklist";

export interface StatCard {
  label: string;
  value: string;
  delta: string;
  up: boolean;
  icon: StatIcon;
}

export const stats: StatCard[] = [
  { label: "Active projects", value: "24", delta: "+3 vs last week", up: true, icon: "layers" },
  { label: "In review", value: "6", delta: "+2 vs last week", up: true, icon: "eye" },
  { label: "Blocked", value: "2", delta: "-1 vs last week", up: false, icon: "x-circle" },
  { label: "Completed", value: "38", delta: "+5 vs last week", up: true, icon: "checklist" },
];

export interface ActivityItem {
  initials: string;
  name: string;
  rest: string;
  time: string;
}

export const activity: ActivityItem[] = [
  { initials: "BR", name: "Bianca Reyes", rest: "moved AST-098 to In review", time: "12m ago" },
  { initials: "DO", name: "Dara Osei", rest: "flagged AST-112 as Blocked", time: "1h ago" },
  { initials: "AC", name: "Adam Cox", rest: "commented on Design system rollout", time: "2h ago" },
  { initials: "FH", name: "Farid Haddad", rest: "completed Token export task", time: "3h ago" },
  { initials: "CN", name: "Caleb Ndlovu", rest: "created AST-142", time: "Yesterday" },
];
