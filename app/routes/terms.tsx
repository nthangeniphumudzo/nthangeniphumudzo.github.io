import type { Route } from "./+types/terms";
import PageShell from "../components/PageShell";
import { pageMeta } from "../lib/seo";
import { COMPANY_NAME, POLICIES_UPDATED, SUPPORT_EMAIL } from "../constants";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Terms of use",
    description: "The terms for using Qwilo, including Qwilo Plus subscriptions.",
    path: "/terms",
  });
}

const link = "font-medium text-[var(--accent)] underline";
const Email = () => <a className={link} href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function Terms() {
  return (
    <PageShell
      title="Terms of use"
      intro="These terms apply when you use the Qwilo app or this website. By using Qwilo you agree to them, to the community guidelines and to our privacy policy. Please read them, and if you are under 18, read them with a parent or guardian."
      updated={POLICIES_UPDATED}
    >
      <section>
        <h2>Who we are</h2>
        <p>Qwilo is provided by {COMPANY_NAME} ("Qwilo", "we", "us"), South Africa. Contact: <Email />.</p>
      </section>

      <section>
        <h2>Who can use Qwilo</h2>
        <p>
          Qwilo is for high school learners, mainly in Grades 10 to 12, studying the South African CAPS curriculum. If you are under 18, you
          need the permission of a parent or guardian to use Qwilo, and to buy Qwilo Plus.
        </p>
      </section>

      <section>
        <h2>Your account</h2>
        <ul>
          <li>You sign in with your own Google or Apple account and are responsible for keeping it secure.</li>
          <li>An account is for one learner and can be signed in on one device at a time. Do not share your account or Qwilo Plus with others.</li>
          <li>Give accurate information, such as your grade, and choose a display name that does not include your full name, contact details or anything offensive.</li>
        </ul>
      </section>

      <section>
        <h2>Qwilo Plus subscriptions</h2>
        <ul>
          <li>
            Qwilo is free to download and use. Qwilo Plus is an optional auto-renewable subscription that adds features such as Ask Qwilo (AI
            study help), Advanced challenges and a second note on each lesson slide. The app shows what each plan includes before you buy.
          </li>
          <li>Plans are monthly, every 3 months or yearly. The price and length are shown in the app before you buy, in your store's currency.</li>
          <li>
            Payment is charged to your Apple ID or Google Play account when you confirm the purchase. Your plan renews automatically at the same
            price and length unless you cancel at least 24 hours before the end of the current period. Your account is charged for renewal within
            the 24 hours before the period ends.
          </li>
          <li>
            You can cancel or change your plan at any time in your App Store or Google Play account settings (Subscriptions). Cancelling stops
            the next renewal; you keep Qwilo Plus until the end of the period you have paid for. Deleting the app or your Qwilo account does not
            cancel a store subscription.
          </li>
          <li>
            Refunds are handled by Apple or Google under their refund policies. This does not affect any rights you have under South African
            consumer law.
          </li>
          <li>If we change a plan's price, your store will tell you in advance, and you can cancel before the new price applies.</li>
          <li>When a plan ends, the Plus features close, but your progress, notes and earlier Ask Qwilo answers stay in your account.</li>
        </ul>
      </section>

      <section>
        <h2>Ask Qwilo and study help</h2>
        <p>
          Ask Qwilo uses artificial intelligence to explain lessons. Its answers are usually helpful but can be wrong or incomplete, so check
          anything important against your textbook or with your teacher. Do not include personal information, such as your full name, phone
          number or address, in your questions. Qwilo helps you learn and check your understanding; it does not guarantee exam results and does
          not replace your teacher, school or textbooks.
        </p>
      </section>

      <section>
        <h2>Community</h2>
        <p>
          You agree to follow the <a className={link} href="/community-guidelines">community guidelines</a>. Keep comments about learning, and
          never share contact details or ask anyone to move to another app. Moderators may hide content and restrict or close accounts that
          break the guidelines or these terms. You keep the rights to what you post, and give us permission to show it in Qwilo and to remove it.
        </p>
      </section>

      <section>
        <h2>Our content</h2>
        <p>
          Lessons, diagrams, quizzes and the app itself belong to Qwilo or the people who license them to us. Past exam papers are provided
          for study and belong to their publishers. You may use all of this for your own study, but not copy, republish, sell or build
          another service from it.
        </p>
      </section>

      <section>
        <h2>Acceptable use</h2>
        <p>Do not misuse Qwilo: do not try to break or overload it, get into other accounts, copy content in bulk, get around the Qwilo Plus checks, or use it to harm, bully or contact other learners.</p>
      </section>

      <section>
        <h2>Availability and changes</h2>
        <p>
          We work to keep Qwilo available and accurate, but some features need an internet connection, and we may change, add or remove
          features to improve the app. If we change these terms in an important way, we will tell you in the app before the change applies.
        </p>
      </section>

      <section>
        <h2>Ending your use</h2>
        <p>
          You can stop using Qwilo and delete your account at any time (see <a className={link} href="/account-deletion">delete your account</a>).
          We may restrict or close an account that breaks these terms, in particular where a learner's safety is at risk.
        </p>
      </section>

      <section>
        <h2>Liability</h2>
        <p>
          Qwilo is provided as it is. To the extent the law allows, we are not liable for indirect loss, or for loss caused by things outside our
          reasonable control. Nothing in these terms limits rights you have under the Consumer Protection Act or other South African law that
          cannot be excluded.
        </p>
      </section>

      <section>
        <h2>App Store and Google Play</h2>
        <p>
          If you got Qwilo from Apple's App Store: these terms are between you and Qwilo, not Apple. Apple is not responsible for Qwilo or its
          content, and has no obligation to provide maintenance or support for it. If Qwilo fails to meet any applicable warranty, you may
          notify Apple, which may refund the purchase price, if any; Apple has no other warranty obligation for Qwilo. Qwilo, not Apple, is
          responsible for handling any claims about the app, including product liability, legal compliance and intellectual property claims.
          You must also follow the App Store's terms for using apps. Apple and its subsidiaries are third-party beneficiaries of these terms
          and may enforce them. The same applies, with the necessary changes, to Google if you got Qwilo from Google Play.
        </p>
      </section>

      <section>
        <h2>Law</h2>
        <p>These terms are governed by the law of the Republic of South Africa, and South African courts have jurisdiction.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Questions about these terms, or a complaint: <Email />.</p>
      </section>
    </PageShell>
  );
}
