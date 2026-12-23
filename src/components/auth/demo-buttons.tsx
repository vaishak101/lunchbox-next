import { demoLogin } from "@/actions/auth";
import { SubmitButton } from "@/components/form";

/** One-click entry for portfolio visitors. Works without JavaScript. */
export function DemoButtons({ only }: { only?: "user" | "admin" }) {
  return (
    <div className="rounded-pill border-2 border-dashed border-salmon/70 bg-salmon-soft/40 p-5">
      <p className="mb-1 text-body font-bold">Just looking around?</p>
      <p className="mb-4 text-small font-light">
        Jump straight in with a demo account. Demo data is reset every night.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        {only !== "admin" && (
          <form action={demoLogin} className="flex-1">
            <input type="hidden" name="role" value="user" />
            <SubmitButton className="btn-cta w-full text-body" pendingText="Opening…">
              Try as a diner
            </SubmitButton>
          </form>
        )}
        {only !== "user" && (
          <form action={demoLogin} className="flex-1">
            <input type="hidden" name="role" value="admin" />
            <SubmitButton className="btn-outline w-full py-3 text-body" pendingText="Opening…">
              Try as an admin
            </SubmitButton>
          </form>
        )}
      </div>
    </div>
  );
}
