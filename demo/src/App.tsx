import { useEffect, useState } from "react";
import {
  Avatar,
  AvatarLabel,
  Button,
  Dropdown,
  Icon,
  IconButton,
  Input,
  Tag,
  useTheme,
  type IconName,
} from "@uiastra/react";
import { Overview } from "./pages/Overview";
import { Projects } from "./pages/Projects";
import { Team } from "./pages/Team";
import { CommandPalette } from "./CommandPalette";
import { NewProjectModal } from "./NewProjectModal";
import { team } from "./data";

type PageId = "overview" | "projects" | "team";

const NAV: { id: PageId; label: string; icon: IconName; badge?: string }[] = [
  { id: "overview", label: "Overview", icon: "check-circle" },
  { id: "projects", label: "Projects", icon: "edit", badge: "8" },
  { id: "team", label: "Team", icon: "profile-circle" },
];

const SECONDARY: { label: string; icon: IconName }[] = [
  { label: "Calendar", icon: "calendar" },
  { label: "Favorites", icon: "star" },
  { label: "Settings", icon: "settings" },
];

export function App() {
  const [page, setPage] = useState<PageId>("overview");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const { theme, toggleTheme, accent, setAccent } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar__brand">
          <span className="sidebar__logo">
            <Icon name="star" size={18} />
          </span>
          <span className="sidebar__wordmark">Astra Console</span>
        </div>

        <div className="sidebar__section">Workspace</div>
        {NAV.map((item) => (
          <button
            key={item.id}
            className={`nav-item${page === item.id ? " nav-item--active" : ""}`}
            onClick={() => setPage(item.id)}
          >
            <Icon name={item.icon} size={18} />
            {item.label}
            {item.badge && (
              <span className="nav-item__badge">
                <Tag size="xs" pill>
                  {item.badge}
                </Tag>
              </span>
            )}
          </button>
        ))}

        <div className="sidebar__section">General</div>
        {SECONDARY.map((item) => (
          <button key={item.label} className="nav-item">
            <Icon name={item.icon} size={18} />
            {item.label}
          </button>
        ))}

        <div className="sidebar__spacer" />
        <div className="sidebar__user">
          <AvatarLabel
            name="Adam Cox"
            subtitle="adam@astra.io"
            initials="AC"
            status
            statusState="online"
          />
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar__search">
            <Input
              placeholder="Search or jump to…  ⌘K"
              leftIcon={<Icon name="search" size={18} />}
              onFocus={() => setPaletteOpen(true)}
            />
          </div>
          <div className="topbar__actions">
            <Dropdown
              size="sm"
              value={accent}
              onChange={(e) => setAccent(e.target.value as typeof accent)}
              options={[
                { label: "Green", value: "green" },
                { label: "Blue", value: "blue" },
                { label: "Gray", value: "gray" },
              ]}
            />
            <IconButton
              variant="secondary"
              aria-label="Toggle theme"
              icon={<Icon name={theme === "light" ? "info" : "check"} size={18} />}
              onClick={toggleTheme}
            />
            <IconButton
              variant="secondary"
              aria-label="Settings"
              icon={<Icon name="settings" size={18} />}
            />
            <Button leftIcon={<Icon name="plus" size={18} />} onClick={() => setNewProjectOpen(true)}>New project</Button>
          </div>
        </header>

        <main className="content">
          {page === "overview" && <Overview onSeeAll={() => setPage("projects")} />}
          {page === "projects" && <Projects onNewProject={() => setNewProjectOpen(true)} />}
          {page === "team" && <Team />}
        </main>
      </div>

      {newProjectOpen && <NewProjectModal onClose={() => setNewProjectOpen(false)} />}

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          actions={[
            { id: "new", label: "Create new project", icon: <Icon name="plus" size={18} /> },
            { id: "overview", label: "Go to Overview", icon: <Icon name="check-circle" size={18} />, onSelect: () => setPage("overview") },
            { id: "projects", label: "Go to Projects", icon: <Icon name="edit" size={18} />, onSelect: () => setPage("projects") },
            { id: "team", label: "Go to Team", icon: <Icon name="profile-circle" size={18} />, onSelect: () => setPage("team") },
            { id: "theme", label: "Toggle light / dark", icon: <Icon name="settings" size={18} />, onSelect: toggleTheme },
            ...team.map((m) => ({
              id: m.name,
              label: m.name,
              hint: m.role,
              icon: <Avatar size="xs" initials={m.initials} />,
            })),
          ]}
        />
      )}
    </div>
  );
}
