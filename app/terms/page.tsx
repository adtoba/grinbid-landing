import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use - Grinbid",
  description: "The rules for buying and selling on Grinbid.",
};

const sections: LegalSection[] = [
  {
    id: "who-can-use",
    title: "Who can use Grinbid",
    body: (
      <>
        <p>
          You must be at least 18 and able to enter a binding contract. You need an account to buy or sell. You&apos;re
          responsible for everything done through your account, so keep your password private and tell us straight away if
          you think someone else is using it.
        </p>
        <p>The details you give us, including your name, phone number, address and NIN, must be true and your own.</p>
      </>
    ),
  },
  {
    id: "our-role",
    title: "What Grinbid does",
    body: (
      <p>
        Grinbid is a marketplace. Sellers list their own items, and the sale is between the buyer and the seller. We
        aren&apos;t the seller, except for Grindeals, which Grinbid sells and delivers itself. We hold payments, help with
        delivery and step in when something goes wrong. We don&apos;t inspect every item, and we don&apos;t guarantee what
        sellers say about their items.
      </p>
    ),
  },
  {
    id: "buying",
    title: "Buying and buyer protection",
    body: (
      <ul>
        <li>The price, delivery option and any buyer fee are shown before you pay.</li>
        <li>
          When you pay, Grinbid holds the money. The seller is paid after you confirm delivery with your delivery code, or
          when the protection window shown on your order ends.
        </li>
        <li>
          If the item doesn&apos;t arrive, isn&apos;t as described, arrives damaged or is the wrong item, report it from the
          order before the window ends. The payment stays on hold while we look into it. We may then release it to the
          seller, or refund you to your Grinbid wallet.
        </li>
        <li>Only confirm delivery once you have the item and have checked it.</li>
      </ul>
    ),
  },
  {
    id: "selling",
    title: "Selling",
    body: (
      <ul>
        <li>
          Only list items you own and have the right to sell. Describe them honestly, with real photos, and include any
          faults.
        </li>
        <li>
          Deliver within the timeline of the delivery option the buyer picked, and keep the buyer updated in chat.
        </li>
        <li>
          A seller fee is taken from each sale before the money reaches your wallet. The fee is shown before you accept an
          order.
        </li>
        <li>
          Free accounts can have a limited number of active listings, and their listings are shown to buyers in their own
          state.
        </li>
        <li>
          Seller plans are sold on grinbid.com. A plan renews each month on your saved card until you cancel. You can cancel
          at any time, and you keep the plan until the end of the period you&apos;ve paid for. We don&apos;t refund partial
          months.
        </li>
      </ul>
    ),
  },
  {
    id: "prohibited",
    title: "Items you can't sell",
    body: (
      <>
        <p>Don&apos;t list:</p>
        <ul>
          <li>weapons, ammunition or explosives</li>
          <li>drugs, prescription medicines or drug equipment</li>
          <li>stolen goods, or counterfeit or pirated items</li>
          <li>adult content or services</li>
          <li>live animals, or human remains or body parts</li>
          <li>financial products, gift cards, or crypto offered as payment</li>
          <li>anything illegal in Nigeria, or anything that needs a licence you don&apos;t have</li>
        </ul>
        <p>We can remove any listing that breaks these rules without notice.</p>
      </>
    ),
  },
  {
    id: "conduct",
    title: "Content and behaviour",
    body: (
      <>
        <p>
          <strong>We don&apos;t tolerate abusive content or users.</strong>{" "}Don&apos;t post or send anything that is hateful,
          harassing, threatening, sexual or violent, or that misleads people or infringes someone else&apos;s rights. Don&apos;t
          scam, spam, or try to take payment outside Grinbid to avoid buyer protection.
        </p>
        <p>
          You can report a listing from its page. From a chat, you can report the other person or block them, so they can&apos;t
          message you. We review reports within 24 hours. We may remove content, and suspend or close accounts that break
          these rules.
        </p>
        <p>
          You keep ownership of what you post. You give Grinbid permission to show it on Grinbid and in our promotion of your
          listings.
        </p>
      </>
    ),
  },
  {
    id: "wallet",
    title: "Your wallet",
    body: (
      <p>
        Sales, refunds and top-ups go to your Grinbid wallet. You can withdraw to a Nigerian bank account in your name,
        subject to the minimum amount and the fee shown in the app. Payments are processed by our licensed payment provider,
        Monnify. We may hold or reverse funds connected to fraud, a dispute, or a breach of these terms.
      </p>
    ),
  },
  {
    id: "closing",
    title: "Closing your account",
    body: (
      <p>
        You can delete your account at any time in the app: go to Profile, then Settings, then Delete account. First finish
        any orders in progress and withdraw your wallet balance. Our{" "}
        <a href="/privacy">Privacy Policy</a>{" "}explains what happens to your data. We may suspend or close an account that
        breaks these terms.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    body: (
      <p>
        Grinbid is provided &quot;as is&quot;. As far as the law allows, we aren&apos;t liable for indirect losses, or for
        anything a buyer or seller does. Our total liability for any claim is limited to the fees you paid us in the 12
        months before the claim. None of this limits rights you have that the law doesn&apos;t allow us to exclude.
      </p>
    ),
  },
  {
    id: "law",
    title: "Changes and governing law",
    body: (
      <p>
        We may update these terms. If a change matters, we&apos;ll tell you in the app or by email before it takes effect. If
        you keep using Grinbid after that, you accept the new terms. These terms are governed by the laws of the Federal
        Republic of Nigeria, and the courts of Lagos State will hear any dispute.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="3 December 2026"
      intro={
        <p>
          These terms are an agreement between you and Grinbid. They cover your use of the Grinbid app and website. By
          creating an account, you agree to them and to our <a href="/privacy">Privacy Policy</a>.
        </p>
      }
      sections={sections}
    />
  );
}
