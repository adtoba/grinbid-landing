import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy - Grinbid",
  description: "What Grinbid collects, why, who we share it with, and how to delete your data.",
};

const sections: LegalSection[] = [
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect what we need to run the marketplace:</p>
        <ul>
          <li>
            <strong>Account details:</strong>{" "}your name, email address, phone number and password (stored encrypted).
          </li>
          <li>
            <strong>Location and address:</strong>{" "}the state and city you choose, and the delivery address you enter at
            checkout. We use your state to show you items and delivery options near you.
          </li>
          <li>
            <strong>Identity details:</strong>{" "}your NIN, and ID photos if you apply to become a seller on a paid plan.
          </li>
          <li>
            <strong>Listings and messages:</strong>{" "}the items you list (photos, descriptions, prices), your chats, voice
            notes and offers, the ratings and reports you send, and the people you block.
          </li>
          <li>
            <strong>Orders and payments:</strong>{" "}what you buy and sell, wallet transactions, and the bank account you add
            for withdrawals. Card details are entered on our payment provider&apos;s checkout. We never see or store your
            full card number.
          </li>
          <li>
            <strong>Activity:</strong>{" "}which listings you view, favourite or add to your cart. We use this to rank
            &quot;Trending near you&quot;.
          </li>
          <li>
            <strong>Device details:</strong>{" "}a push notification token for your device.
          </li>
        </ul>
        <p>
          The app never collects your precise location. Grinbid does not use advertising trackers, and we don&apos;t sell
          your data.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <ul>
        <li>To create and secure your account, and to verify your email.</li>
        <li>To show listings, let buyers and sellers chat, and process orders, deliveries, disputes and refunds.</li>
        <li>To hold payments until delivery, pay sellers, and process withdrawals.</li>
        <li>To send you notifications and emails about your orders, messages and account.</li>
        <li>
          To review reports. When you report someone from a chat, our team reads your recent messages with them.
        </li>
        <li>To prevent fraud and abuse, enforce our <a href="/terms">Terms of Use</a>, and meet our legal obligations.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          <strong>Other users</strong>{" "}see your public profile: your name, the state you sell from, your listings and your
          ratings. When you place an order, the seller sees the name, phone number and address needed to deliver it.
        </p>
        <p>
          <strong>Service providers</strong>{" "}process data for us under contract, only to run Grinbid:
        </p>
        <ul>
          <li>Monnify (Moniepoint), for card payments, bank transfers and payouts</li>
          <li>OneSignal, for push notifications</li>
          <li>Pusher, for real-time chat delivery</li>
          <li>Zoho, for sending email</li>
          <li>Our cloud hosting and file storage providers</li>
        </ul>
        <p>
          Each provider must protect your data at least as well as this policy does. We may also share data when the law
          requires it, or to protect our users from fraud or harm.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <p>We keep your data while your account is open.</p>
        <p>
          When you delete your account, we erase your name, email, phone number, address, NIN, bank accounts, delivery
          settings, saved card, notifications and favourites, and we take down your active listings.
        </p>
        <p>
          We keep records of completed orders and payments for as long as Nigerian law requires, but without your details.
          Messages you sent stay visible to the people you sent them to, marked as from &quot;Deleted user&quot;.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights and choices",
    body: (
      <>
        <p>Under the Nigeria Data Protection Act 2023, you can:</p>
        <ul>
          <li>see the data we hold about you, and correct it in your profile</li>
          <li>ask us to delete your data</li>
          <li>object to how we use it, or withdraw your consent</li>
          <li>complain to the Nigeria Data Protection Commission</li>
        </ul>
        <p>
          <strong>To delete your account</strong>, go to Profile, then Settings, then Delete account in the app. You can also
          email <a href="mailto:contact@grinbid.com">contact@grinbid.com</a>{" "}from the address on your account.
        </p>
        <p>You can turn off notifications in your phone&apos;s settings at any time.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        All data is sent over encrypted connections, and passwords are stored hashed. Payments are handled by a licensed
        payment provider. No system is perfectly secure, so if we learn of a breach that affects you, we&apos;ll tell you
        and the regulator as the law requires.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Grinbid is for people aged 18 and over. We don&apos;t knowingly collect data from anyone younger. If you think a
        child has an account, email us and we&apos;ll delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        If we make important changes to this policy, we&apos;ll tell you in the app or by email. For any privacy question,
        email <a href="mailto:contact@grinbid.com">contact@grinbid.com</a>{" "}or write to Grinbid, 52 Omorinre Johnson, Lekki
        Phase 1, Lagos, Nigeria.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="3 December 2026"
      intro={
        <p>
          This policy explains what personal data Grinbid collects when you use our app and website, why we collect it, who
          we share it with, and how you can delete it.
        </p>
      }
      sections={sections}
    />
  );
}
