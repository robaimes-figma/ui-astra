import { useMemo, useState } from "react";
import {
  Avatar,
  AvatarGroup,
  Button,
  ColumnTitle,
  Dropdown,
  Icon,
  IconButton,
  Input,
  Pagination,
  Status,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tab,
  Tabs,
  Tag,
  Tooltip,
  type SortDirection,
} from "@uiastra/react";
import { projects, statusMeta, type Project, type ProjectStatus } from "../data";

type SortKey = "name" | "priority" | "progress" | "due";
const PAGE_SIZE = 5;
const priorityRank = { Low: 0, Medium: 1, High: 2 } as const;
const priorityTone: Record<Project["priority"], boolean> = {
  Low: true,
  Medium: true,
  High: false,
};

export function Projects({ onNewProject }: { onNewProject?: () => void }) {
  const [tab, setTab] = useState<"all" | ProjectStatus>("all");
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("due");
  const [sortDir, setSortDir] = useState<SortDirection>("asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const rows = projects.filter((p) => {
      if (tab !== "all" && p.status !== tab) return false;
      if (priority !== "all" && p.priority !== priority) return false;
      const q = query.toLowerCase();
      return !q || (p.name + p.client + p.id).toLowerCase().includes(q);
    });
    const dir = sortDir === "desc" ? -1 : 1;
    return [...rows].sort((a, b) => {
      switch (sortKey) {
        case "priority":
          return (priorityRank[a.priority] - priorityRank[b.priority]) * dir;
        case "progress":
          return (a.progress - b.progress) * dir;
        default:
          return a[sortKey].localeCompare(b[sortKey]) * dir;
      }
    });
  }, [tab, query, priority, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  };
  const sortOf = (key: SortKey): SortDirection => (sortKey === key ? sortDir : "none");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    for (const p of projects) c[p.status] = (c[p.status] ?? 0) + 1;
    return c;
  }, []);

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-head__title">Projects</h1>
          <p className="page-head__sub">{filtered.length} of {projects.length} projects</p>
        </div>
        <div className="page-head__actions">
          <Button variant="secondary" leftIcon={<Icon name="settings" size={18} />}>
            Columns
          </Button>
          <Button leftIcon={<Icon name="plus" size={18} />} onClick={onNewProject}>New project</Button>
        </div>
      </div>

      <Tabs variant="v2">
        {(["all", "active", "review", "blocked", "done"] as const).map((t) => (
          <Tab
            key={t}
            active={tab === t}
            onClick={() => {
              setTab(t);
              setPage(1);
            }}
            tag={<Tag size="xs" pill>{counts[t] ?? 0}</Tag>}
          >
            {t === "all" ? "All" : statusMeta[t].label}
          </Tab>
        ))}
      </Tabs>

      <section className="panel">
        <div className="panel__head">
          <div className="toolbar" style={{ width: "100%" }}>
            <div className="toolbar__grow" style={{ maxWidth: 320 }}>
              <Input
                placeholder="Search projects…"
                leftIcon={<Icon name="search" size={18} />}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <Dropdown
              value={priority}
              onChange={(e) => {
                setPriority(e.target.value);
                setPage(1);
              }}
              options={[
                { label: "All priorities", value: "all" },
                { label: "High", value: "High" },
                { label: "Medium", value: "Medium" },
                { label: "Low", value: "Low" },
              ]}
            />
          </div>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <ColumnTitle sort={sortOf("name")} onSort={() => toggleSort("name")}>
                Project
              </ColumnTitle>
              <ColumnTitle>Status</ColumnTitle>
              <ColumnTitle sort={sortOf("priority")} onSort={() => toggleSort("priority")}>
                Priority
              </ColumnTitle>
              <ColumnTitle sort={sortOf("progress")} onSort={() => toggleSort("progress")}>
                Progress
              </ColumnTitle>
              <ColumnTitle>Team</ColumnTitle>
              <ColumnTitle sort={sortOf("due")} onSort={() => toggleSort("due")}>
                Due
              </ColumnTitle>
              <ColumnTitle style={{ textAlign: "right" }}>Actions</ColumnTitle>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((p) => {
              const meta = statusMeta[p.status];
              return (
                <TableRow key={p.id}>
                  <TableCell>
                    <div className="cell-strong">{p.name}</div>
                    <div className="muted">
                      {p.id} · {p.client}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Status state={meta.presence} label={meta.label} />
                  </TableCell>
                  <TableCell>
                    <Tag size="sm" outline={priorityTone[p.priority]}>
                      {p.priority}
                    </Tag>
                  </TableCell>
                  <TableCell>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div
                        style={{
                          width: 80,
                          height: 6,
                          borderRadius: 999,
                          background: "var(--ui-surface-hover)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${p.progress}%`,
                            height: "100%",
                            background: "var(--ui-primary-surface-default)",
                          }}
                        />
                      </div>
                      <span className="muted">{p.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <AvatarGroup size="xs" max={3}>
                      {p.team.map((m) => (
                        <Avatar key={m.name} size="xs" initials={m.initials} />
                      ))}
                    </AvatarGroup>
                  </TableCell>
                  <TableCell>
                    <span className="muted">{p.due}</span>
                  </TableCell>
                  <TableCell>
                    <div className="row-actions">
                      <Tooltip content="Edit">
                        <IconButton
                          size="sm"
                          variant="ghost"
                          aria-label="Edit"
                          icon={<Icon name="edit" size={16} />}
                        />
                      </Tooltip>
                      <Tooltip content="Delete">
                        <IconButton
                          size="sm"
                          variant="ghost"
                          aria-label="Delete"
                          icon={<Icon name="trash" size={16} />}
                        />
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        <div className="panel__foot">
          <span className="muted">
            Showing {rows.length ? (safePage - 1) * PAGE_SIZE + 1 : 0}–
            {(safePage - 1) * PAGE_SIZE + rows.length} of {filtered.length}
          </span>
          <Pagination
            count={pageCount}
            page={safePage}
            onChange={setPage}
            showLabels={false}
          />
        </div>
      </section>
    </>
  );
}
