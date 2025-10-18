import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { me, type MeResponse, updateMe, type UpdateMePayload } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const Account = () => {
  const [profile, setProfile] = useState<MeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const navigate = useNavigate();

  useEffect(() => {
    me()
      .then((p) => setProfile(p))
      .catch((e: any) => {
        if (e?.message?.toLowerCase().includes("unauthorized") || e?.message?.includes("401")) {
          navigate("/signin", { replace: true });
          return;
        }
        setError(e?.message || "Failed to load account");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  // Debounced autosave
  const debouncedSave = useMemo(() => {
    let t: any;
    return (payload: UpdateMePayload) => {
      setSaving("saving");
      clearTimeout(t);
      t = setTimeout(async () => {
        try {
          const updated = await updateMe(payload);
          setProfile(updated);
          setSaving("saved");
          setTimeout(() => setSaving("idle"), 1200);
        } catch (e) {
          setSaving("error");
        }
      }, 500);
    };
  }, []);

  const onChange = (field: keyof UpdateMePayload, value: any) => {
    setProfile((p) => (p ? { ...p, [field]: value } as any : p));
    debouncedSave({ [field]: value } as UpdateMePayload);
  };

  if (loading) return <div className="p-6">Loading account...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (!profile) return <div className="p-6">No profile found</div>;

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Your Account</h1>
          <span className="text-sm text-muted-foreground">
            {saving === "saving" && "Saving..."}
            {saving === "saved" && "Saved"}
            {saving === "error" && <span className="text-red-500">Save failed</span>}
          </span>
        </div>

        {/* Profile details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-card border border-border rounded-2xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={profile.name || ""} onChange={(e) => onChange("name", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={profile.email} disabled />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={profile.phone || ""} onChange={(e) => onChange("phone", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="avatar">Avatar URL</Label>
                <Input id="avatar" value={profile.avatarUrl || ""} onChange={(e) => onChange("avatarUrl", e.target.value)} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" value={profile.address || ""} onChange={(e) => onChange("address", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" value={profile.city || ""} onChange={(e) => onChange("city", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input id="state" value={profile.state || ""} onChange={(e) => onChange("state", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Input id="country" value={profile.country || ""} onChange={(e) => onChange("country", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="zip">ZIP</Label>
                <Input id="zip" value={profile.zip || ""} onChange={(e) => onChange("zip", e.target.value)} />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-full bg-primary/20 overflow-hidden flex items-center justify-center text-primary text-2xl font-semibold">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt="User avatar" className="w-full h-full object-cover" />
              ) : (
                (profile.name?.[0] || profile.email?.[0] || "U").toUpperCase()
              )}
            </div>
            <div className="text-sm text-muted-foreground">Provider: {profile.provider}</div>
            <div className="text-xs text-muted-foreground">Joined: {profile.createdAt ? new Date(profile.createdAt).toLocaleString() : "-"}</div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <Label htmlFor="services">Services Taken</Label>
            <Input id="services" type="number" value={profile.servicesCount ?? 0} onChange={(e) => onChange("servicesCount", Number(e.target.value))} />
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <Label htmlFor="team">Number of Users</Label>
            <Input id="team" type="number" value={profile.teamUsersCount ?? 0} onChange={(e) => onChange("teamUsersCount", Number(e.target.value))} />
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <Label htmlFor="rating">Technician Rating (0-5)</Label>
            <Input id="rating" type="number" min={0} max={5} step={0.1} value={profile.technicianRating ?? 0} onChange={(e) => onChange("technicianRating", Number(e.target.value))} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
