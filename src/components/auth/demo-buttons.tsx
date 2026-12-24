import { demoLogin } from "@/actions/auth";
import { SubmitButton } from "@/components/form";

/** One-click entry for portfolio visitors. Works without JavaScript. */
export function DemoButtons({ only }: { only?: "user" | "admin" }) {
  return (
    <div className="rounded-pill bg-accent-soft p-5 sm:p-6">
      <p className="mb-1 font-display text-[1.25rem] font-semibold">Just looking around?</p>
      <p className="mb-4 text-small text-ink/75">
        Jump straight in with a demo account. Demo data resets every night.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        {only !== "admin" && (
          <form action={demoLogin} className="flex-1">
            <input type="hidden" name="role" value="user" />
            <SubmitButton className="btn-cta w-full" pendingText="Opening…">
              Try as a diner
            </SubmitButton>
          </form>
        )}
        {only !== "user" && (
          <form action={demoLogin} className="flex-1">
            <input type="hidden" name="role" value="admin" />
            <SubmitButton className="btn-outline w-full bg-surface py-3.5 text-cta" pendingText="Opening…">
              Try as an admin
            </SubmitButton>
          </form>
        )}
      </div>
    </div>
  );
}
