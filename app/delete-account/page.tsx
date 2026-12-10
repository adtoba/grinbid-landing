import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Delete your account - Grinbid",
  description: "How to delete your Grinbid account and personal data, in the app or by email.",
};

// Linked from the Google Play Data safety form: users must be able to ask for
// deletion without reinstalling the app.
const MAILTO =
  "mailto:contact@grinbid.com?subject=Delete%20my%20Grinbid%20account&body=Please%20delete%20my%20Grinbid%20account%20and%20personal%20data.%0A%0AName%3A%20%0APhone%20number%20on%20the%20account%3A%20";

const sections: LegalSection[] = [
  {
    id: "in-the-app",
    title: "Delete it in the app",
    body: (
      <ol className="list-decimal pl-5 space-y-1.5">
        <li>Open Grinbid and sign in.</li>
        <li>Go to Profile, then Settings.</li>
        <li>Tap Delete account, enter your password and confirm.</li>
      </ol>
    ),
  },
  {
    id: "by-email",
    title: "Or ask us by email",
    body: (
      <>
        <p>
          If you no longer have the app, email{" "}
          <a href={MAILTO}>contact@grinbid.com</a>{" "}from the email address on your account, with the subject
          &quot;Delete my Grinbid account&quot;. We&apos;ll confirm it&apos;s you and delete the account within 7 days.
        </p>
        <p>
          <a
            href={MAILTO}
            className="inline-block rounded-full bg-gb-gold px-5 py-2.5 font-semibold"
            style={{ color: "var(--gb-on-gold)" }}
          >
            Email a deletion request
          </a>
        </p>
      </>
    ),
  },
  {
    id: "before",
    title: "Before you delete",
    body: (
      <p>
        Finish any orders in progress, and withdraw your wallet balance to your bank. We can&apos;t delete an account while
        a payment is on hold or money is still in the wallet, so nobody is left with an unfinished order.
      </p>
    ),
  },
  {
    id: "what-is-deleted",
    title: "What we delete",
    body: (
      <ul>
        <li>Your name, email address, phone number and address from your profile</li>
        <li>Your active listings, favourites and cart</li>
        <li>Saved bank accounts, delivery settings and any saved card</li>
        <li>Your notifications and the people you&apos;ve blocked</li>
      </ul>
    ),
  },
  {
    id: "what-we-keep",
    title: "What we keep",
    body: (
      <p>
        Identity verification details (your NIN and any ID or business documents) are moved to a restricted record and
        kept for 5 years, as financial and anti-money-laundering rules require, then deleted. Your selfie is deleted
        straight away. Records of completed orders and payments are kept for 6 years, without your name or contact
        details. Messages you sent stay visible to the people you sent them to, marked as from &quot;Deleted
        user&quot;. Ratings you left stay on the seller&apos;s profile, also under &quot;Deleted user&quot;. See our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
    ),
  },
];

export default function DeleteAccountPage() {
  return (
    <LegalPage
      title="Delete your Grinbid account"
      updated="7 December 2026"
      intro={
        <p>
          You can delete your account and personal data at any time, in the app or by email. Deleting is permanent: you
          won&apos;t be able to sign in or get the account back.
        </p>
      }
      sections={sections}
    />
  );
}
