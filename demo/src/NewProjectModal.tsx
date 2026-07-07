import { useEffect, useState } from "react";
import { Button, Dropdown, Icon, IconButton, Input, TextArea } from "@uiastra/react";

export function NewProjectModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [due, setDue] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal__backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-label="New project"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__header">
          <h2 className="modal__title">New project</h2>
          <IconButton
            size="sm"
            variant="ghost"
            aria-label="Close"
            icon={<Icon name="close" size={18} />}
            onClick={onClose}
          />
        </div>

        <div className="modal__body">
          <div className="form-field">
            <label className="form-label">Project name</label>
            <Input
              placeholder="e.g. Design system rollout"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-field">
            <label className="form-label">Client</label>
            <Input
              placeholder="e.g. Acme Corp"
              value={client}
              onChange={(e) => setClient(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="form-label">Priority</label>
              <Dropdown
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                options={[
                  { label: "Low", value: "Low" },
                  { label: "Medium", value: "Medium" },
                  { label: "High", value: "High" },
                ]}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Due date</label>
              <Input
                type="date"
                value={due}
                onChange={(e) => setDue(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Description</label>
            <TextArea
              placeholder="Brief summary of the project…"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="modal__footer">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            leftIcon={<Icon name="plus" size={18} />}
            onClick={onClose}
            disabled={!name.trim()}
          >
            Create project
          </Button>
        </div>
      </div>
    </div>
  );
}
