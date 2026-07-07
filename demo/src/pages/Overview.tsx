import {
  Alert,
  Avatar,
  AvatarGroup,
  Button,
  Icon,
  Status,
  Tag,
} from "@uiastra/react";
import { activity, projects, statusMeta } from "../data";

const stats = [
  { label: "Active projects", value: "24", delta: "+3", up: true, icon: "edit" as const },
  { label: "In review", value: "6", delta: "+2", up: true, icon: "info" as const },
  { label: "Blocked", value: "2", delta: "-1", up: false, icon: "close" as const },
  { label: "Completed", value: "38", delta: "+5", up: true, icon: "check-circle" as const },
];

export function Overview({ onSeeAll }: { onSeeAll: () => void }) {
  const recent = projects.slice(0, 4);

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-head__title">Good morning, Adam</h1>
          <p className="page-head__sub">Here's what's happening across your workspace.</p>
        </div>
        <div className="page-head__actions">
          <Button variant="secondary" leftIcon={<Icon name="calendar" size={18} />}>
            This week
          </Button>
          <Button leftIcon={<Icon name="plus" size={18} />}>New project</Button>
        </div>
      </div>

      <Alert
        type="warning"
        title="2 projects need attention"
        description="Billing dashboard v2 is blocked and the Accessibility audit is due in 3 days."
        closable
        actions={
          <Button size="sm" variant="secondary" onClick={onSeeAll}>
            Review now
          </Button>
        }
      />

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
                {s.delta} vs last week
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="two-col">
        <section className="panel">
          <div className="panel__head">
            <span className="panel__title">Recent projects</span>
            <span style={{ marginLeft: "auto" }}>
              <Button size="sm" variant="ghost" rightIcon={<Icon name="arrow-right" size={16} />} onClick={onSeeAll}>
                See all
              </Button>
            </span>
          </div>
          <div className="panel__body feed">
            {recent.map((p) => {
              const meta = statusMeta[p.status];
              return (
                <div key={p.id} className="feed__item" style={{ alignItems: "center" }}>
                  <Status state={meta.presence} />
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
                      <Avatar key={m.name} size="xs" initials={m.initials} />
                    ))}
                  </AvatarGroup>
                </div>
              );
            })}
          </div>
        </section>

        <section className="panel">
          <div className="panel__head">
            <span className="panel__title">Activity</span>
          </div>
          <div className="panel__body feed">
            {activity.map((a, i) => (
              <div key={i} className="feed__item">
                <Avatar size="sm" initials={a.who.initials} />
                <div>
                  <div className="feed__text">
                    <b>{a.who.name}</b> {a.action} <b>{a.target}</b>
                  </div>
                  <div className="feed__time">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
