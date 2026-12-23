"use client";

import { useActionState, useState } from "react";
import { changePassword, deactivateAccount, updateProfile } from "@/actions/account";
import { Field, SubmitButton, useActionToast } from "@/components/form";
import type { FormState } from "@/lib/validation";

type Profile = { name: string; email: string; phone: string; address: string | null; isDemo: boolean; joined: string };
type InnerTab = "update" | "password" | "delete";

const innerTabs: { id: InnerTab; label: string }[] = [
  { id: "update", label: "Update Profile" },
  { id: "password", label: "Change Password" },
  { id: "delete", label: "Delete Profile" },
];

/** Original ProfileTab: details on the left, inner tabs on the right. */
export function ProfilePanel({ profile, role, extraTab }: { profile: Profile; role: "user" | "admin"; extraTab?: { label: string; content: React.ReactNode } }) {
  const [tab, setTab] = useState<InnerTab | "extra">("update");
  const tabs = extraTab ? [...innerTabs, { id: "extra" as const, label: extraTab.label }] : innerTabs;

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <div className="animate-fade-up self-start rounded-pill bg-salmon-soft/50 p-6">
        <div className="mb-4 grid size-20 place-items-center rounded-full border-[5px] border-black bg-white text-[2rem] font-bold">
          {profile.name.charAt(0).toUpperCase()}
        </div>
        <h2 className="text-lead leading-tight font-bold break-words">{profile.name}</h2>
        <dl className="mt-4 space-y-3 text-small">
          <Detail label="Email" value={profile.email} />
          <Detail label="Phone" value={profile.phone} />
          {role === "user" && <Detail label="Address" value={profile.address ?? "None"} />}
          <Detail label="Member since" value={profile.joined} />
        </dl>
      </div>

      <div className="min-w-0">
        <div role="tablist" className="mb-6 flex flex-wrap gap-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-[15px] border border-salmon px-4 py-2 text-small font-light transition-colors duration-300 ${
                tab === t.id ? "bg-salmon" : "hover:bg-salmon-soft"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {profile.isDemo && tab !== "extra" && (
          <p className="mb-6 animate-fade-in rounded-card border border-dashed border-salmon p-4 text-small">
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
      <dt className="text-xs font-bold tracking-wide text-black/50 uppercase">{label}</dt>
      <dd className="break-words">{value}</dd>
    </div>
  );
}

function UpdateForm({ profile, role }: { profile: Profile; role: "user" | "admin" }) {
  const [state, action] = useActionState(updateProfile, {} as FormState);
  useActionToast(state);
  return (
    <form action={action} noValidate className="max-w-xl space-y-6">
      <Field name="name" label="Name" defaultValue={profile.name} autoComplete="name" state={state} />
      <Field name="phone" label="Phone Number" type="tel" defaultValue={profile.phone} autoComplete="tel" state={state} />
      {role === "user" && (
        <Field name="address" label="Address" defaultValue={profile.address ?? ""} autoComplete="street-address" state={state} />
      )}
      <SubmitButton className="btn-cta text-body" pendingText="Saving…">
        Update Profile
      </SubmitButton>
    </form>
  );
}

function PasswordForm() {
  const [state, action] = useActionState(changePassword, {} as FormState);
  useActionToast(state);
  return (
    <form key={state.at ?? "pw"} action={action} noValidate className="max-w-xl space-y-6">
      <Field name="currentPassword" label="Current Password" type="password" autoComplete="current-password" state={state} />
      <Field name="password" label="New Password" type="password" autoComplete="new-password" state={state} />
      <Field name="confirmPassword" label="Confirm New Password" type="password" autoComplete="new-password" state={state} />
      <SubmitButton className="btn-cta text-body" pendingText="Saving…">
        Change Password
      </SubmitButton>
    </form>
  );
}

function DeleteForm({ role }: { role: "user" | "admin" }) {
  const [state, action] = useActionState(deactivateAccount, {} as FormState);
  useActionToast(state);
  return (
    <form action={action} noValidate className="max-w-xl space-y-6 rounded-pill border-2 border-red-200 p-6">
      <div>
        <h3 className="mb-2 text-body-lg font-bold text-red-600">Delete your {role === "admin" ? "admin " : ""}profile</h3>
        <p className="text-small font-light">
          Your account will be deactivated and you&apos;ll be signed out. {role === "user" && "Your past orders stay in our records."}
        </p>
      </div>
      <Field name="confirm" label='Type "DELETE" to confirm' autoComplete="off" state={state} />
      <SubmitButton className="btn-danger py-3 text-body" pendingText="Deleting…">
        Delete
      </SubmitButton>
    </form>
  );
}
