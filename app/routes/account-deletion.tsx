import type { Route } from "./+types/account-deletion";
import PageShell from "../components/PageShell";
import { pageMeta } from "../lib/seo";
import { POLICIES_UPDATED, SUPPORT_EMAIL } from "../constants";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Delete your account",
    description: "How to delete your Qwilo account and the data linked to it.",
    path: "/account-deletion",
  });
}

export default function AccountDeletion() {
  return (
    <PageShell
      title="Delete your Qwilo account"
      intro="You can delete your account from inside the app, or ask us to do it by email if you can no longer open the app."
      updated={POLICIES_UPDATED}
    >
      <section>
        <h2>In the app</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Open the <strong>Me</strong> tab and scroll to the bottom.</li>
          <li>Tap <strong>Delete account</strong>, then confirm with <strong>Delete account</strong>.</li>
        </ol>
      </section>
      <section>
        <h2>By email</h2>
        <p>
          Email <a className="font-medium text-[var(--accent)] underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from the address you use for support, with the subject line "Delete my Qwilo account". We will confirm once it is done.
        </p>
      </section>
      <section>
        <h2>What happens</h2>
        <ul>
          <li>Straight away, we delete your sign-in links to Google and Apple, your notes on lesson slides and your notifications, and sign you out. Your display name is replaced with "Deleted learner".</li>
          <li>Your other learning records, such as quiz answers and progress, are kept without anything that can identify you, so our learning statistics stay accurate. They can no longer be linked to you.</li>
          <li>Comments you posted in a community stay, shown as written by "Deleted learner". Reports and moderation records are kept for as long as we need them to keep learners safe or the law requires.</li>
          <li>Backups are kept for a limited time for recovery, and are then overwritten.</li>
        </ul>
        <p>
          If you sign in again with the same Google or Apple account later, you start with a new, empty account.
        </p>
      </section>
      <section>
        <h2>Qwilo Plus</h2>
        <p>
          Deleting your account does not cancel a Qwilo Plus subscription bought in the App Store or Google Play. Cancel it first in your App Store or Google Play account settings, under Subscriptions. See the <a className="font-medium text-[var(--accent)] underline" href="/privacy">privacy policy</a> for more about your information.
        </p>
      </section>
    </PageShell>
  );
}
