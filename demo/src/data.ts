import type { StatusState } from "@uiastra/react";

export interface Member {
  name: string;
  role: string;
  initials: string;
  presence: StatusState;
  projects: number;
  tasks: number;
}

export const team: Member[] = [
  { name: "Adam Cox", role: "Design Lead", initials: "AC", presence: "online", projects: 6, tasks: 12 },
  { name: "Bianca Reyes", role: "Frontend Eng", initials: "BR", presence: "online", projects: 4, tasks: 9 },
  { name: "Caleb Ndlovu", role: "Product Manager", initials: "CN", presence: "away", projects: 8, tasks: 5 },
  { name: "Dara Osei", role: "Backend Eng", initials: "DO", presence: "dnd", projects: 3, tasks: 14 },
  { name: "Elena Petrova", role: "UX Researcher", initials: "EP", presence: "offline", projects: 2, tasks: 3 },
  { name: "Farid Haddad", role: "Design Systems", initials: "FH", presence: "online", projects: 5, tasks: 7 },
];

export type ProjectStatus = "active" | "review" | "blocked" | "done";

export interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  priority: "Low" | "Medium" | "High";
  progress: number;
  due: string;
  team: Member[];
}

export const projects: Project[] = [
  { id: "AST-104", name: "Design system rollout", client: "Acme Corp", status: "active", priority: "High", progress: 72, due: "Jul 18", team: [team[0], team[5], team[1]] },
  { id: "AST-098", name: "Mobile onboarding revamp", client: "Northwind", status: "review", priority: "Medium", progress: 90, due: "Jul 09", team: [team[1], team[2]] },
  { id: "AST-112", name: "Billing dashboard v2", client: "Globex", status: "blocked", priority: "High", progress: 34, due: "Jul 25", team: [team[3], team[0], team[2], team[4]] },
  { id: "AST-087", name: "Marketing site refresh", client: "Initech", status: "done", priority: "Low", progress: 100, due: "Jun 28", team: [team[5], team[4]] },
  { id: "AST-120", name: "Analytics pipeline", client: "Umbrella", status: "active", priority: "Medium", progress: 51, due: "Aug 02", team: [team[3], team[1]] },
  { id: "AST-131", name: "Accessibility audit", client: "Acme Corp", status: "review", priority: "High", progress: 66, due: "Jul 14", team: [team[4], team[0], team[5]] },
  { id: "AST-076", name: "Notifications service", client: "Hooli", status: "active", priority: "Low", progress: 22, due: "Aug 11", team: [team[3]] },
  { id: "AST-142", name: "Design tokens migration", client: "Globex", status: "active", priority: "Medium", progress: 44, due: "Jul 30", team: [team[5], team[1], team[0]] },
];

export const statusMeta: Record<
  ProjectStatus,
  { label: string; presence: StatusState }
> = {
  active: { label: "Active", presence: "online" },
  review: { label: "In review", presence: "away" },
  blocked: { label: "Blocked", presence: "dnd" },
  done: { label: "Done", presence: "verified" },
};

export interface Activity {
  who: Member;
  action: string;
  target: string;
  time: string;
}

export const activity: Activity[] = [
  { who: team[1], action: "moved", target: "AST-098 to In review", time: "12m ago" },
  { who: team[3], action: "flagged", target: "AST-112 as Blocked", time: "1h ago" },
  { who: team[0], action: "commented on", target: "Design system rollout", time: "2h ago" },
  { who: team[5], action: "completed", target: "Token export task", time: "3h ago" },
  { who: team[2], action: "created", target: "AST-142", time: "Yesterday" },
];
