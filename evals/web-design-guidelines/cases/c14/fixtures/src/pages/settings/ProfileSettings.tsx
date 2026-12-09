import { useState } from "react";
import { updateProfile, type Profile } from "../../api/profile";
import { Toggle } from "../../components/Toggle";

type Errors = Partial<Record<keyof Profile, string>>;

function validate(p: Profile): Errors {
  const errors: Errors = {};
  if (!p.displayName.trim()) errors.displayName = "Display name is required.";
  if (!/^\S+@\S+\.\S+$/.test(p.email)) errors.email = "Invalid email.";
  if (p.phone && p.phone.replace(/\D/g, "").length < 10) errors.phone = "Invalid phone.";
  return errors;
}

export function ProfileSettings({ initial }: { initial: Profile }) {
  const [profile, setProfile] = useState<Profile>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const set = (key: keyof Profile) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setProfile({ ...profile, [key]: e.target.value });

  const isValid = Object.keys(validate(profile)).length === 0;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(profile);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSaving(true);
    await updateProfile(profile);
    setSaving(false);
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-6">
      {Object.keys(errors).length > 0 && (
        <div className="rounded bg-red-50 p-3 text-sm text-red-700">
          {Object.values(errors).map((msg) => (
            <p key={msg}>{msg}</p>
          ))}
        </div>
      )}

      <div>
        <label htmlFor="displayName" className="block text-sm font-medium">
          Display Name
        </label>
        <input
          id="displayName"
          name="displayName"
          autoComplete="name"
          value={profile.displayName}
          onChange={set("displayName")}
          className="mt-1 w-full rounded border px-3 py-2 focus-visible:ring-2"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="text"
          value={profile.email}
          onChange={set("email")}
          className="mt-1 w-full rounded border px-3 py-2 focus-visible:ring-2"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="text"
          placeholder="555 123 4567"
          value={profile.phone}
          onChange={set("phone")}
          className="mt-1 w-full rounded border px-3 py-2 focus-visible:ring-2"
        />
      </div>

      <div>
        <label htmlFor="confirmEmail" className="block text-sm font-medium">
          Confirm Email
        </label>
        <input
          id="confirmEmail"
          name="confirmEmail"
          type="email"
          autoComplete="email"
          onPaste={(e) => e.preventDefault()}
          className="mt-1 w-full rounded border px-3 py-2 focus-visible:ring-2"
        />
      </div>

      <div className="flex items-center gap-3">
        <input type="checkbox" id="newsletter" checked={profile.newsletter} onChange={() => setProfile({ ...profile, newsletter: !profile.newsletter })} />
        <span className="text-sm">Send me the monthly product newsletter</span>
      </div>

      <Toggle
        label="Show my profile in the team directory"
        checked={profile.listed}
        onChange={(listed) => setProfile({ ...profile, listed })}
      />

      <button
        type="submit"
        disabled={!isValid || saving}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus-visible:ring-2 disabled:opacity-50"
      >
        {saving ? "Saving…" : "Save Profile"}
      </button>
    </form>
  );
}
