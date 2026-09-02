import { useState, type ReactNode } from "react";
import { activity, recentProjects, stats, type ProjectStatus, type StatIcon } from "./data";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChecklistIcon,
  ChevronDownIcon,
  CloseIcon,
  EditIcon,
  EyeIcon,
  InfoBoldIcon,
  InfoIcon,
  LayersIcon,
  PlusIcon,
  ProfileIcon,
  SearchIcon,
  SettingsIcon,
  StarIcon,
  TrendDownIcon,
  TrendUpIcon,
  VerifiedBadgeIcon,
  XCircleIcon,
} from "./icons";

// Everything on this screen is hand-built. There is no <Button>, <Tag>,
// <Avatar> or <Alert> to reach for — each one is spelled out with a plain
// element and a class, the way you'd wire it up straight from a Figma export
// that carries no Code Connect mappings.

const STAT_ICONS: Record<StatIcon, ReactNode> = {
  layers: <LayersIcon size={16} />,
  eye: <EyeIcon size={16} />,
  "x-circle": <XCircleIcon size={16} />,
  checklist: <ChecklistIcon size={16} />,
};

function StatusDot({ status }: { status: ProjectStatus }) {
  if (status === "done") return <VerifiedBadgeIcon size={12} />;
  return <span className={`status-dot status-dot--${status}`} aria-hidden="true" />;
}

export function App() {
  const [alertOpen, setAlertOpen] = useState(true);

  return (
    <div className="app">
      {/* ---- Sidebar ---- */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand__logo">
            <StarIcon size={18} />
          </span>
          <span className="brand__wordmark">Astra Console</span>
        </div>

        <div className="nav-section">Workspace</div>
        <button className="nav-item nav-item--active" type="button">
          <CheckCircleIcon size={18} />
          <span>Overview</span>
        </button>
        <button className="nav-item" type="button">
          <EditIcon size={18} />
          <span>Projects</span>
          <span className="nav-item__badge">8</span>
        </button>
        <button className="nav-item" type="button">
          <ProfileIcon size={18} />
          <span>Team</span>
        </button>

        <div className="nav-section">General</div>
        <button className="nav-item" type="button">
          <CalendarIcon size={18} />
          <span>Calendar</span>
        </button>
        <button className="nav-item" type="button">
          <StarIcon size={18} />
          <span>Favorites</span>
        </button>
        <button className="nav-item" type="button">
          <SettingsIcon size={18} />
          <span>Settings</span>
        </button>

        <div className="sidebar__spacer" />

        <div className="sidebar__user">
          <span className="avatar avatar--md avatar--initials">
            AC
            <span className="avatar__status" />
          </span>
          <span className="user__meta">
            <span className="user__name">Adam Cox</span>
            <span className="user__sub">adam@astra.io</span>
          </span>
        </div>
      </aside>

      {/* ---- Main column ---- */}
      <div className="main">
        <header className="topbar">
          <label className="field field--search">
            <SearchIcon size={20} className="field__icon" />
            <input
              className="field__input"
              type="text"
              placeholder="Search or jump to…  ⌘K"
            />
          </label>

          <div className="topbar__actions">
            <button className="field field--select" type="button">
              <span className="field__value">Green</span>
              <ChevronDownIcon size={20} className="field__icon" />
            </button>
            <button className="icon-button" type="button" aria-label="What's new">
              <InfoIcon size={22} />
            </button>
            <button className="icon-button" type="button" aria-label="Settings">
              <SettingsIcon size={22} />
            </button>
            <button className="btn btn--primary btn--lg" type="button">
              <PlusIcon size={20} />
              New project
            </button>
          </div>
        </header>

        <main className="content">
          {/* Page head */}
          <div className="page-head">
            <div className="page-head__titles">
              <h1 className="page-head__title">Good morning, Adam</h1>
              <p className="page-head__sub">Here's what's happening across your workspace.</p>
            </div>
            <div className="page-head__actions">
              <button className="btn btn--secondary" type="button">
                This week
              </button>
              <button className="btn btn--primary" type="button">
                <ProfileIcon size={18} />
                New project
              </button>
            </div>
          </div>

          {/* Attention alert */}
          {alertOpen && (
            <div className="alert alert--warning" role="status">
              <span className="alert__icon">
                <InfoBoldIcon size={24} />
              </span>
              <div className="alert__body">
                <div className="alert__text">
                  <p className="alert__title">2 projects need attention</p>
                  <p className="alert__desc">
                    Billing dashboard v2 is blocked and the Accessibility audit is due in 3 days.
                  </p>
                </div>
                <button className="btn btn--primary btn--xs" type="button">
                  Review now
                </button>
              </div>
              <button
                className="alert__close"
                type="button"
                aria-label="Dismiss"
                onClick={() => setAlertOpen(false)}
              >
                <CloseIcon size={20} />
              </button>
            </div>
          )}

          {/* Stat cards */}
          <div className="stat-grid">
            {stats.map((s) => (
              <div key={s.label} className="stat-card">
                <span className="stat-card__label">
                  {STAT_ICONS[s.icon]}
                  {s.label}
                </span>
                <span className="stat-card__value">{s.value}</span>
                <span className={`stat-card__delta stat-card__delta--${s.up ? "up" : "down"}`}>
                  {s.up ? <TrendUpIcon size={14} /> : <TrendDownIcon size={14} />}
                  {s.delta}
                </span>
              </div>
            ))}
          </div>

          {/* Recent projects + Activity */}
          <div className="two-col">
            <section className="panel panel--recent">
              <div className="panel__head">
                <span className="panel__title">Recent projects</span>
                <button className="btn btn--ghost btn--sm" type="button">
                  See all
                  <ArrowRightIcon size={18} />
                </button>
              </div>
              <div className="panel__body feed">
                {recentProjects.map((p) => (
                  <div key={p.id} className="proj-row">
                    <StatusDot status={p.status} />
                    <div className="proj-row__meta">
                      <span className="proj-row__name">{p.name}</span>
                      <span className="proj-row__sub">
                        {p.id} · {p.client}
                      </span>
                    </div>
                    <span className="tag tag--outline">{p.progress}%</span>
                    <span className="avatar-group">
                      {p.team.map((initials, i) => (
                        <span key={i} className="avatar avatar--xs avatar--photo">
                          {initials}
                        </span>
                      ))}
                    </span>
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
                  <div key={i} className="act-row">
                    <span className="avatar avatar--sm avatar--soft">{a.initials}</span>
                    <div className="act-row__meta">
                      <p className="act-row__text">
                        <b>{a.name}</b> {a.rest}
                      </p>
                      <span className="act-row__time">{a.time}</span>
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
