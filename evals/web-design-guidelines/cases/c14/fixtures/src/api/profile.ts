export type Profile = {
  displayName: string;
  email: string;
  phone: string;
  newsletter: boolean;
  listed: boolean;
};

export async function updateProfile(profile: Profile): Promise<void> {
  const res = await fetch("/api/me", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profile),
  });
  if (!res.ok) throw new Error(`Profile update failed: ${res.status}`);
}
