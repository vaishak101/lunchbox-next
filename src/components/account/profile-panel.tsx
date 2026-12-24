"use client";

import { useActionState, useState } from "react";
import { changePassword, deactivateAccount, updateProfile } from "@/actions/account";
import { Field, SubmitButton, useActionToast } from "@/components/form";
import type { FormState } from "@/lib/validation";

type Profile = { name: string; email: string; phone: string; address: string | null; isDemo: boolean; joined: string };
type InnerTab = "update" | "password" | "delete";

const innerTabs: { id: InnerTab; label: string }[] = [
  { id: "update", label: "Edit details" },
  { id: "password", label: "Password" },
  { id: "delete", label: "Delete account" },
];

/** Profile: identity card on the left, settings with inner tabs on the right. */
export function ProfilePanel({ profile, role, extraTab }: { profile: Profile; role: "user" | "admin"; extraTab?: { label: string; content: React.ReactNode } }) {
  const [tab, setTab] = useState<InnerTab | "extra">("update");
  const tabs = extraTab ? [...innerTabs, { id: "extra" as const, label: extraTab.label }] : innerTabs;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="animate-fade-up self-start rounded-[28px] bg-primary p-7 text-cream">
        <div className="mb-5 grid size-20 place-items-center rounded-full bg-accent font-display text-[2.25rem] font-semibold text-ink ring-4 ring-white/15">
          {profile.name.charAt(0).toUpperCase()}
        </div>
        <h2 className="text-[1.6rem] leading-tight font-semibold break-words text-white">{profile.name}</h2>
        <dl className="mt-6 space-y-4 border-t border-white/15 pt-6 text-small">
          <Detail label="Email" value={profile.email} />
          <Detail label="Phone" value={profile.phone} />
          {role === "user" && <Detail label="Address" value={profile.address ?? "None"} />}
          <Detail label="Member since" value={profile.joined} />
        </dl>
      </div>

      <div className="min-w-0 rounded-[28px] border border-line bg-surface p-6 sm:p-8">
        <div role="tablist" className="mb-7 flex flex-wrap gap-6 border-b border-line">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`-mb-px border-b-2 pb-3 text-small font-semibold transition-colors duration-300 ${
                tab === t.id ? "border-primary text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {profile.isDemo && tab !== "extra" && (
          <p className="mb-6 animate-fade-in rounded-card bg-accent-soft p-4 text-small">
            You&apos;re using a shared demo account, so these settings are locked. Sign up to try them out.
          </p>
        )}

        <div key={tab} role="tabpanel" className="animate-fade-up">
          {tab === "update" && <UpdateForm profile={profile} role={role} />}
          {tab === "password" && <PasswordForm />}
          {tab === "delete" && <DeleteForm role={role} />}
          {tab === "extra" && extraTab?.content}
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-cream/60">{label}</dt>
      <dd className="break-words text-white">{value}</dd>
    </div>
  );
}

function UpdateForm({ profile, role }: { profile: Profile; role: "user" | "admin" }) {
  const [state, action] = useActionState(updateProfile, {} as FormState);
  useActionToast(state);
  return (
    <form action={action} noValidate className="max-w-xl space-y-6">
      <Field name="name" label="Name" defaultValue={profile.name} autoComplete="name" state={state} />
      <Field name="phone" label="Phone number" type="tel" defaultValue={profile.phone} autoComplete="tel" state={state} />
      {role === "user" && (
        <Field name="address" label="Address" defaultValue={profile.address ?? ""} autoComplete="street-address" state={state} />
      )}
      <SubmitButton className="btn-cta" pendingText="Saving…">
        Save changes
      </SubmitButton>
    </form>
  );
}

function PasswordForm() {
  const [state, action] = useActionState(changePassword, {} as FormState);
  useActionToast(state);
  return (
    <form key={state.at ?? "pw"} action={action} noValidate className="max-w-xl space-y-6">
      <Field name="currentPassword" label="Current password" type="password" autoComplete="current-password" state={state} />
      <Field name="password" label="New password" type="password" autoComplete="new-password" state={state} />
      <Field name="confirmPassword" label="Confirm new password" type="password" autoComplete="new-password" state={state} />
      <SubmitButton className="btn-cta" pendingText="Saving…">
        Update password
      </SubmitButton>
    </form>
  );
}

function DeleteForm({ role }: { role: "user" | "admin" }) {
  const [state, action] = useActionState(deactivateAccount, {} as FormState);
  useActionToast(state);
  return (
    <form action={action} noValidate className="max-w-xl space-y-6 rounded-pill bg-nonveg/5 p-6 ring-1 ring-nonveg/20">
      <div>
        <h3 className="mb-2 text-[1.25rem] font-semibold text-nonveg">Delete your {role === "admin" ? "admin " : ""}profile</h3>
        <p className="text-small">
          Your account will be deactivated and you&apos;ll be signed out. {role === "user" && "Your past orders stay in our records."}
        </p>
      </div>
      <Field name="confirm" label='Type "DELETE" to confirm' autoComplete="off" state={state} />
      <SubmitButton className="btn-danger" pendingText="Deleting…">
        Delete
      </SubmitButton>
    </form>
  );
}
