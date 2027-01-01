import type { Route } from "./+types/privacy";
import PageShell from "../components/PageShell";
import { pageMeta } from "../lib/seo";
import { COMPANY_NAME, POLICIES_UPDATED, SUPPORT_EMAIL } from "../constants";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Privacy policy",
    description: "What Qwilo collects, why, who helps us process it, how long we keep it, and your rights under POPIA.",
    path: "/privacy",
  });
}

const link = "font-medium text-[var(--accent)] underline";
const Email = () => <a className={link} href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function Privacy() {
  return (
    <PageShell
      title="Privacy policy"
      intro="Qwilo collects as little personal information as it can. This policy explains what we collect, why, who helps us process it, how long we keep it, and what you can ask us to do. It applies to the Qwilo app on iPhone, iPad and Android, and to this website."
      updated={POLICIES_UPDATED}
    >
      <section>
        <h2>Who we are</h2>
        <p>
          Qwilo is run by {COMPANY_NAME} ("Qwilo", "we", "us"), a company in South Africa. We are the responsible party for your
          personal information under the Protection of Personal Information Act, 2013 (POPIA). For any privacy question or request,
          email our information officer at <Email />.
        </p>
      </section>

      <section>
        <h2>Who Qwilo is for</h2>
        <p>
          Qwilo is a study app for South African high school learners in Grades 10 to 12, so most of our users are under 18. If you are
          under 18, use Qwilo with the knowledge and permission of a parent or guardian, and ask them before you buy Qwilo Plus. A parent or
          guardian can contact us at any time to ask what we hold about their child, or to have it corrected or deleted.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Sign-in.</strong> You sign in with Google or Apple. We keep only a scrambled (hashed) reference to that account, and a
            keyed hash of its verified email address so we can recognise you if you sign in with the other provider. We never store your
            email address, phone number, real name, photo, age or location. For Sign in with Apple we also keep an encrypted token so we
            can disconnect your Apple account when you delete Qwilo.
          </li>
          <li><strong>Profile.</strong> The display name you choose and your grade.</li>
          <li>
            <strong>Learning.</strong> The lessons you open, your quiz and challenge answers, topic status, understanding levels, streak and
            XP, bookmarks, notes you add to lesson slides, and plans you add to the planner. This is what makes your roadmap, levels and
            progress work, also when you switch phones.
          </li>
          <li>
            <strong>Ask Qwilo.</strong> The questions you ask and the answers you receive, kept against your account so you can read them
            again. Without your name or account, the questions are also kept so our content team can improve lessons.
          </li>
          <li>
            <strong>Feedback and community.</strong> Feedback you send on a lesson (read only by the Qwilo team), your votes on community
            discussions (only totals are ever shown), your comments and reactions on community tips, and reports you make.
          </li>
          <li><strong>Qwilo Plus.</strong> Whether you have a plan, which plan, and when it renews or ends. We never see your card or bank details.</li>
          <li>
            <strong>Device and app.</strong> Your device type (iPhone, iPad or Android) and app version for your signed-in session, and, if
            the app crashes, the error message, the screen and the app version, without your name or account.
          </li>
        </ul>
        <p>We do not use advertising, advertising identifiers or tracking, we do not sell personal information, and we do not build profiles of you for marketing.</p>
      </section>

      <section id="waiting-list">
        <h2>The waiting list</h2>
        <p>
          If you join the waiting list on this website, we keep your name and email address, encrypted, only to email you when Qwilo is
          available. We do not use them for anything else or share them. Ask us at any time and we will remove them. Learners under 18
          should ask a parent or guardian to sign up for them.
        </p>
      </section>

      <section id="competition">
        <h2>The share-and-win competition</h2>
        <p>
          If you enter the competition on this website, we keep your name and cellphone number, encrypted, only to make your
          personal link and to contact you if you win. We do not add them to any marketing list or share them. Ask us at any time and we
          will remove them. When someone opens this website through an entrant's link, we count it for that entrant. To count each
          person once, your browser keeps a random code, and we keep only scrambled codes made from it and from your IP address, which
          cannot be turned back into them. If your browser asks not to be tracked, visits through a link are not counted.
        </p>
      </section>

      <section id="partner-links">
        <h2>Links from people who promote Qwilo</h2>
        <p>
          Some people share Qwilo with a link of their own. When you open this website through one, we count the visit for that
          person, and whether you went on to an app store. We do not tell them who you are, and we do not know it ourselves. To count
          each person once we use the same random code and scrambled codes as for the competition above. If your browser asks not to
          be tracked, nothing is counted.
        </p>
      </section>

      <section id="website-visits">
        <h2>Visits to this website</h2>
        <p>
          When you open a page on this website, we count the visit, so we know how many people the website reaches each day and each
          month. We do not use cookies for this, and we do not store your IP address. To count each visitor once, we keep a scrambled
          code made from your IP address that cannot be turned back into it. The code is different every day and every month, so your
          visits on different days cannot be linked, and it is deleted the day after that day or month ends. After that we keep only the
          totals. If your browser asks not to be tracked (Global Privacy Control or Do Not Track), your visits are not counted.
        </p>
        <p>
          To learn which parts of this website help and which confuse, we also record what happens during a visit: which parts of a
          page are read and for how long, how far down the page you scroll, what you tap or click, and where the visit ends. We do not
          record what you type. This is tied only to a random code your browser makes for that one tab and forgets when you close it,
          with no cookie, no IP address and no account, along with the kind of screen (phone, tablet or computer), whether you use an
          iPhone or Android, the app you opened the link in (such as TikTok), the website that sent you (only its name, such as google.com, never the page you were on), and the campaign named in the link, if any. These records
          are deleted after 30 days. If your browser asks not to be tracked, nothing is recorded. The learner app and the web app do not
          record taps this way.
        </p>
      </section>

      <section>
        <h2>Why we use it</h2>
        <ul>
          <li>To run your account, lessons, quizzes, roadmap, notes, planner and progress, and keep them in sync between devices.</li>
          <li>To answer your questions in Ask Qwilo and show you your earlier answers.</li>
          <li>To provide Qwilo Plus and check whether your plan is active.</li>
          <li>To run moderated communities and keep learners safe, including handling reports.</li>
          <li>To improve lessons and quizzes using learning results across all learners, and to fix problems.</li>
          <li>To meet our legal obligations.</li>
        </ul>
        <p>We process this information because it is needed to provide the app you asked to use, because of our legitimate interest in running a safe and working service, or because the law requires it.</p>
      </section>

      <section>
        <h2>Who helps us process it</h2>
        <p>We use a small number of service providers (operators). They may only use your information to provide their service to us.</p>
        <ul>
          <li><strong>Microsoft Azure</strong> hosts our servers, and <strong>MongoDB Atlas</strong> our database, in Microsoft's South Africa North region.</li>
          <li>
            <strong>Anthropic</strong> provides the AI model behind Ask Qwilo. It receives your question, the lesson you are on and your
            recent questions in that conversation, but not your name or account. Ask Qwilo may look things up on a short list of
            educational websites to answer a question.
          </li>
          <li><strong>Google and Apple</strong> confirm who you are when you sign in.</li>
          <li><strong>Apple (App Store) and Google (Google Play)</strong> take payment for Qwilo Plus under their own terms.</li>
          <li><strong>RevenueCat</strong> manages Qwilo Plus subscriptions. It receives your Qwilo account reference and your store purchases, not your name.</li>
        </ul>
        <p>
          Anthropic and RevenueCat process information in the United States. When information leaves South Africa we only use providers that
          are bound to protect it to a standard comparable to POPIA, as section 72 of POPIA requires.
        </p>
      </section>

      <section>
        <h2>Who can see what</h2>
        <p>
          Other learners see only your display name and grade, and only next to comments you post in a community. There are no public
          profiles, private messages, "online" indicators or location features. Your notes, planner, Ask Qwilo conversations, quiz results and
          lesson feedback are private to you and to the Qwilo team members who need them to run the service.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep your information while your account is open. When you delete your account (see{" "}
          <a className={link} href="/account-deletion">delete your account</a>), we delete your sign-in links, your notes and your
          notifications straight away and replace your display name with "Deleted learner". Your other learning records, such as quiz answers
          and progress, stay without anything that can identify you, to keep our learning statistics accurate. Reports and moderation records
          are kept for as long as we need them to keep learners safe or the law requires. Backups are kept for a limited time for recovery,
          and are then overwritten.
        </p>
      </section>

      <section>
        <h2>How we protect it</h2>
        <p>
          Information travels encrypted (HTTPS), sign-in references are stored as hashes, and sensitive values are encrypted at rest. Access is
          limited to the Qwilo team members who need it, and every admin action is logged. Each account can be signed in on one device at a time.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          Under POPIA you can ask what personal information we hold about you, ask us to correct or delete it, object to how we use it, and
          complain if you are unhappy. Email <Email /> and we will reply within 30 days. You can delete your account in the app at any time. If
          you are not satisfied with our answer, you can complain to the Information Regulator of South Africa at{" "}
          <a className={link} href="https://inforegulator.org.za" target="_blank" rel="noreferrer">inforegulator.org.za</a>.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>If we change this policy, we will update the date at the top. For important changes, we will also tell learners in the app before they take effect.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>{COMPANY_NAME}, information officer: <Email />.</p>
      </section>
    </PageShell>
  );
}
