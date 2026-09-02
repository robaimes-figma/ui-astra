import type { StatusState } from "@uiastra/react";

// Content for the "Overview — Astra Console" screen, transcribed from the
// Astra Workflow File (Figma node 4-2).

export interface Member {
  name: string;
  initials: string;
}

export type ProjectStatus = "active" | "review" | "blocked" | "done";

export interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  progress: number;
  team: Member[];
}

// Maps a project status to the presence dot the Status component renders.
export const statusPresence: Record<ProjectStatus, StatusState> = {
  active: "online",
  review: "away",
  blocked: "dnd",
  done: "verified",
};

export const recentProjects: Project[] = [
  {
    id: "AST-104",
    name: "Design system rollout",
    client: "Acme Corp",
    status: "active",
    progress: 72,
    team: [
      { name: "Adam Cox", initials: "AC" },
      { name: "Bianca Reyes", initials: "BD" },
      { name: "Caleb Ndlovu", initials: "CE" },
    ],
  },
  {
    id: "AST-098",
    name: "Mobile onboarding revamp",
    client: "Northwind",
    status: "review",
    progress: 90,
    team: [
      { name: "Adam Cox", initials: "AC" },
      { name: "Bianca Reyes", initials: "BD" },
      { name: "Caleb Ndlovu", initials: "CE" },
    ],
  },
  {
    id: "AST-112",
    name: "Billing dashboard v2",
    client: "Globex",
    status: "blocked",
    progress: 34,
    team: [
      { name: "Adam Cox", initials: "AC" },
      { name: "Bianca Reyes", initials: "BD" },
      { name: "Caleb Ndlovu", initials: "CE" },
    ],
  },
  {
    id: "AST-087",
    name: "Marketing site refresh",
    client: "Initech",
    status: "done",
    progress: 100,
    team: [
      { name: "Adam Cox", initials: "AC" },
      { name: "Bianca Reyes", initials: "BD" },
      { name: "Caleb Ndlovu", initials: "CE" },
    ],
  },
];

export interface StatCard {
  label: string;
  value: string;
  delta: string;
  up: boolean;
  icon: "edit" | "info" | "close" | "check-circle";
}

export const stats: StatCard[] = [
  { label: "Active projects", value: "24", delta: "+3 vs last week", up: true, icon: "edit" },
  { label: "In review", value: "6", delta: "+2 vs last week", up: true, icon: "info" },
  { label: "Blocked", value: "2", delta: "-1 vs last week", up: false, icon: "close" },
  { label: "Completed", value: "38", delta: "+5 vs last week", up: true, icon: "check-circle" },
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
