import { useState } from "react";
import "../styles/drawer.css";

export type Settings = {
  displayName: string;
  timezone: string;
  digest: boolean;
};

type SettingsDrawerProps = {
  open: boolean;
  initial: Settings;
  timezones: string[];
  onSave: (settings: Settings) => Promise<void>;
  onClose: () => void;
};

export function SettingsDrawer({ open, initial, timezones, onSave, onClose }: SettingsDrawerProps) {
  const [displayName, setDisplayName] = useState(initial.displayName);
  const [timezone, setTimezone] = useState(initial.timezone);
  const [digest, setDigest] = useState(initial.digest);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    setSaving(true);
    setError("");
    try {
      await onSave({ displayName, timezone, digest });
      onClose();
    } catch {
      setError("Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {open && <div className="drawer-backdrop" onClick={onClose} />}
      <aside className="drawer" data-open={open}>
        <button type="button" className="drawer__close" onClick={onClose}>
          ✕
        </button>
        <h2>Settings</h2>

        <div className="drawer__field">
          <label htmlFor="display-name">Display Name</label>
          <input
            id="display-name"
            name="displayName"
            autoComplete="nickname"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </div>

        <div className="drawer__field">
          <label>Timezone</label>
          <select name="timezone" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
            {timezones.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </select>
        </div>

        <div>
          <input type="checkbox" name="digest" checked={digest} onChange={(e) => setDigest(e.target.checked)} />
          <span>Send me a weekly digest</span>
        </div>

        {error && <p className="drawer__error">{error}</p>}

        <button type="button" className="drawer__save" disabled={saving} onClick={save}>
          {saving ? <span className="drawer__spinner" /> : "Save Settings"}
        </button>
      </aside>
    </>
  );
}
