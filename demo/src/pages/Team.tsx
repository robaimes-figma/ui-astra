import {
  Avatar,
  Button,
  Card,
  Icon,
  IconButton,
  Status,
  Tag,
} from "@uiastra/react";
import { team } from "../data";

const presenceLabel: Record<string, string> = {
  online: "Online",
  away: "Away",
  dnd: "Do not disturb",
  offline: "Offline",
  verified: "Verified",
};

export function Team() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-head__title">Team</h1>
          <p className="page-head__sub">{team.length} people in this workspace</p>
        </div>
        <div className="page-head__actions">
          <Button leftIcon={<Icon name="plus" size={18} />}>Invite member</Button>
        </div>
      </div>

      <div className="team-grid">
        {team.map((m) => (
          <Card
            key={m.name}
            footer={
              <div style={{ display: "flex", gap: 8, width: "100%" }}>
                <Button size="sm" variant="secondary" fullWidth leftIcon={<Icon name="profile-circle" size={16} />}>
                  Profile
                </Button>
                <IconButton size="sm" variant="ghost" aria-label="Message" icon={<Icon name="arrow-right" size={16} />} />
              </div>
            }
          >
            <div className="member">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar size="lg" initials={m.initials} status statusState={m.presence} />
                <div style={{ flex: 1 }}>
                  <div className="cell-strong">{m.name}</div>
                  <div className="muted">{m.role}</div>
                </div>
                <Status state={m.presence} label={presenceLabel[m.presence]} />
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <Tag size="xs" outline>{m.projects} projects</Tag>
                <Tag size="xs" outline>{m.tasks} open tasks</Tag>
              </div>
              <div className="member__meta">
                <span>
                  <Icon name="star" size={14} /> Top contributor
                </span>
                <span>
                  <Icon name="calendar" size={14} /> Since 2023
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
