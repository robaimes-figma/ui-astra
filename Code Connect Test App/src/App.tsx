import { useState } from "react";
import {
  Alert,
  Avatar,
  AvatarGroup,
  AvatarLabel,
  Button,
  Dropdown,
  Icon,
  IconButton,
  Input,
  Status,
  Tag,
  type IconName,
} from "@uiastra/react";
import { activity, recentProjects, statusPresence, stats } from "./data";

const WORKSPACE_NAV: { label: string; icon: IconName; active?: boolean; badge?: string }[] = [
  { label: "Overview", icon: "check-circle", active: true },
  { label: "Projects", icon: "edit", badge: "8" },
  { label: "Team", icon: "profile-circle" },
];

const GENERAL_NAV: { label: string; icon: IconName }[] = [
  { label: "Calendar", icon: "calendar" },
  { label: "Favorites", icon: "star" },
  { label: "Settings", icon: "settings" },
];

export function App() {
  const [alertOpen, setAlertOpen] = useState(true);

  return (
    <div className="app">
      {/* ---- Sidebar ---- */}
      <aside className="sidebar">
        <div className="sidebar__brand">
          <span className="sidebar__logo">
            <Icon name="star" size={18} />
          </span>
          <span className="sidebar__wordmark">Astra Console</span>
        </div>

        <div className="sidebar__section">Workspace</div>
        {WORKSPACE_NAV.map((item) => (
          <button
            key={item.label}
            className={`nav-item${item.active ? " nav-item--active" : ""}`}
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
        {GENERAL_NAV.map((item) => (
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

      {/* ---- Main column ---- */}
      <div className="main">
        <header className="topbar">
          <div className="topbar__search">
            <Input placeholder="Search or jump to…  ⌘K" leftIcon={<Icon name="search" size={18} />} />
          </div>
          <div className="topbar__actions">
            <Dropdown
              size="sm"
              defaultValue="green"
              options={[
                { label: "Green", value: "green" },
                { label: "Blue", value: "blue" },
                { label: "Gray", value: "gray" },
              ]}
            />
            <IconButton
              variant="secondary"
              aria-label="What's new"
              icon={<Icon name="info" size={18} />}
            />
            <IconButton
              variant="secondary"
              aria-label="Settings"
              icon={<Icon name="settings" size={18} />}
            />
            <Button leftIcon={<Icon name="plus" size={18} />}>New project</Button>
          </div>
        </header>

        <main className="content">
          {/* Page head */}
          <div className="page-head">
            <div>
              <h1 className="page-head__title">Good morning, Adam</h1>
              <p className="page-head__sub">Here's what's happening across your workspace.</p>
            </div>
            <div className="page-head__actions">
              <Button variant="secondary">This week</Button>
              <Button leftIcon={<Icon name="plus" size={18} />}>New project</Button>
            </div>
          </div>

          {/* Attention alert */}
          {alertOpen && (
            <Alert
              type="warning"
              title="2 projects need attention"
              description="Billing dashboard v2 is blocked and the Accessibility audit is due in 3 days."
              closable
              onClose={() => setAlertOpen(false)}
              actions={
                <Button style={{ width: "100%" }}>Review now</Button>
              }
            />
          )}

          {/* Stat cards */}
          <div className="stat-grid">
            {stats.map((s) => (
              <div key={s.label} className="panel">
                <div className="panel__body stat">
                  <span className="stat__label">
                    <Icon name={s.icon} size={16} />
                    {s.label}
                  </span>
                  <span className="stat__value">{s.value}</span>
                  <span className={`stat__delta stat__delta--${s.up ? "up" : "down"}`}>
                    <Icon name={s.up ? "chevron-up" : "chevron-down"} size={14} />
                    {s.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Recent projects + Activity */}
          <div className="two-col">
            <section className="panel">
              <div className="panel__head">
                <span className="panel__title">Recent projects</span>
                <span style={{ marginLeft: "auto" }}>
                  <Button size="sm" variant="ghost" rightIcon={<Icon name="arrow-right" size={16} />}>
                    See all
                  </Button>
                </span>
              </div>
              <div className="panel__body feed">
                {recentProjects.map((p) => (
                  <div key={p.id} className="feed__item" style={{ alignItems: "center" }}>
                    <Status state={statusPresence[p.status]} />
                    <div style={{ flex: 1 }}>
                      <div className="cell-strong">{p.name}</div>
                      <div className="muted">
                        {p.id} · {p.client}
                      </div>
                    </div>
                    <Tag size="sm" outline>
                      {p.progress}%
                    </Tag>
                    <AvatarGroup size="xs" max={3}>
                      {p.team.map((m) => (
                        <Avatar key={m.initials} size="xs" initials={m.initials} />
                      ))}
                    </AvatarGroup>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel">
              <div className="panel__head">
                <span className="panel__title">Activity</span>
              </div>
              <div className="panel__body feed">
                {activity.map((a, i) => (
                  <div key={i} className="feed__item">
                    <Avatar size="sm" initials={a.initials} />
                    <div>
                      <div className="feed__text">
                        <b>{a.name}</b> {a.rest}
                      </div>
                      <div className="feed__time">{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
