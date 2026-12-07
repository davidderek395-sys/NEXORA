// frontend/app/(dashboard)/settings/page.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Lock, CheckCircle, Sun, Moon, Monitor } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { useUpdateProfile } from "@/lib/query/hooks/useUsers";
import { useTheme } from "@/lib/theme-provider";

// ── Profile schema ──────────────────────────────────────────────
const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});
type ProfileForm = z.infer<typeof profileSchema>;

// ── Password schema ─────────────────────────────────────────────
const passwordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });
type PasswordForm = z.infer<typeof passwordSchema>;

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const { theme, setTheme } = useTheme();
  const updateProfile = useUpdateProfile();
  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);

  const profileForm = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName ?? "",
      lastName: user?.lastName ?? "",
    },
  });

  const passwordForm = useForm<PasswordForm>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onProfileSubmit = (data: ProfileForm) => {
    updateProfile.mutate(data, {
      onSuccess: () => {
        setProfileSaved(true);
        setTimeout(() => setProfileSaved(false), 3000);
      },
    });
  };

  const onPasswordSubmit = (data: PasswordForm) => {
    updateProfile.mutate(
      { password: data.password },
      {
        onSuccess: () => {
          setPasswordSaved(true);
          passwordForm.reset();
          setTimeout(() => setPasswordSaved(false), 3000);
        },
      },
    );
  };

  const inputClass =
    "w-full px-3 py-2 text-sm border border-[hsl(var(--border))] rounded-lg bg-[hsl(var(--background))] text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))]";
  const disabledInputClass =
    "w-full px-3 py-2 text-sm border border-[hsl(var(--border))] rounded-lg bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] cursor-not-allowed";
  const cardClass =
    "bg-[hsl(var(--card))] rounded-xl border border-[hsl(var(--border))] p-6 mb-5";
  const saveButtonClass =
    "px-4 py-2 text-sm font-medium bg-[hsl(var(--accent))] text-white rounded-lg hover:bg-[hsl(243,75%,52%)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors";
  const labelClass = "block text-xs font-medium text-[hsl(var(--foreground))] mb-1";

  return (
    <div className="max-w-2xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[hsl(var(--foreground))]">Settings</h1>
        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
          Manage your profile and account preferences
        </p>
      </div>

      {/* Profile section */}
      <div className={cardClass}>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-full bg-[hsl(var(--accent))]/15 text-[hsl(var(--accent))] flex items-center justify-center flex-shrink-0">
            <User size={15} />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[hsl(var(--foreground))]">Profile</h2>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">Update your display name</p>
          </div>
        </div>

        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>First name</label>
              <input {...profileForm.register("firstName")} className={inputClass} />
              {profileForm.formState.errors.firstName && (
                <p className="text-xs text-[hsl(var(--destructive))] mt-1">
                  {profileForm.formState.errors.firstName.message}
                </p>
              )}
            </div>
            <div>
              <label className={labelClass}>Last name</label>
              <input {...profileForm.register("lastName")} className={inputClass} />
              {profileForm.formState.errors.lastName && (
                <p className="text-xs text-[hsl(var(--destructive))] mt-1">
                  {profileForm.formState.errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className={labelClass}>Email address</label>
            <input type="email" value={user?.email ?? ""} disabled className={disabledInputClass} />
            <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">Email cannot be changed.</p>
          </div>

          <div>
            <label className={labelClass}>Role</label>
            <input
              value={user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : ""}
              disabled
              className={disabledInputClass}
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button type="submit" disabled={updateProfile.isPending} className={saveButtonClass}>
              {updateProfile.isPending ? "Saving…" : "Save changes"}
            </button>
            {profileSaved && (
              <span className="flex items-center gap-1.5 text-xs text-[hsl(var(--nexora-emerald))]">
                <CheckCircle size={13} /> Saved successfully
              </span>
            )}
            {updateProfile.isError && (
              <span className="text-xs text-[hsl(var(--destructive))]">Failed to save. Try again.</span>
            )}
          </div>
        </form>
      </div>

      {/* Password section */}
      <div className={cardClass}>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-full bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] flex items-center justify-center flex-shrink-0">
            <Lock size={15} />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[hsl(var(--foreground))]">Change Password</h2>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">Choose a strong password (min. 8 characters)</p>
          </div>
        </div>

        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
          <div>
            <label className={labelClass}>New password</label>
            <input {...passwordForm.register("password")} type="password" placeholder="••••••••" className={inputClass} />
            {passwordForm.formState.errors.password && (
              <p className="text-xs text-[hsl(var(--destructive))] mt-1">
                {passwordForm.formState.errors.password.message}
              </p>
            )}
          </div>
          <div>
            <label className={labelClass}>Confirm new password</label>
            <input {...passwordForm.register("confirmPassword")} type="password" placeholder="••••••••" className={inputClass} />
            {passwordForm.formState.errors.confirmPassword && (
              <p className="text-xs text-[hsl(var(--destructive))] mt-1">
                {passwordForm.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3 pt-1">
            <button type="submit" disabled={updateProfile.isPending} className={saveButtonClass}>
              {updateProfile.isPending ? "Updating…" : "Update password"}
            </button>
            {passwordSaved && (
              <span className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                <CheckCircle size={13} /> Password updated
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Theme section */}
      <div className={cardClass}>
        <h2 className="text-base font-semibold text-[hsl(var(--foreground))] mb-4">Appearance</h2>
        <div className="flex gap-3">
          {([
            { value: "light" as const, icon: Sun, label: "Light" },
            { value: "dark" as const, icon: Moon, label: "Dark" },
            { value: "system" as const, icon: Monitor, label: "System" },
          ]).map((opt) => (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                theme === opt.value
                  ? "border-[hsl(var(--accent))] bg-[hsl(var(--accent))] text-white"
                  : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))]"
              }`}
            >
              <opt.icon className="w-4 h-4" />
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
