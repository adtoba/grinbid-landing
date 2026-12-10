// Terms of Use text, from Grinbid_ToU_.docx (GRINBID DIGITAL NETWORKS LIMITED).
// Edit the wording here; app/terms/page.tsx only lays it out.

export type Block = { p: string } | { defs: [string, string][] };

export const terms: {
  intro: string;
  sections: { id: string; title: string; blocks: Block[] }[];
} = {
 "intro": "These Terms govern Grinbid mobile application and related services operated by GRINBID DIGITAL NETWORKS LIMITED. They cover a hybrid commerce platform: Grinbid Marketplace, the consumer-to-consumer (C2C) channel, and GrinDeal, the business-to-consumer (B2C) channel. The seller and applicable transaction terms must be identified on each listing, order and checkout.",
 "sections": [
  {
   "id": "who-we-are-and-the-platform",
   "title": "Who we are and the Platform",
   "blocks": [
    {
     "p": "1.1 \"Grinbid\", \"we\", \"us\" and \"our\" mean GRINBID DIGITAL NETWORKS LIMITED, a company registered in Nigeria (RC 9720545). Its registered address is stated as 52 Omorinre Johnson Street, Lekki Phase 1, Lagos State, Nigeria."
    },
    {
     "p": "1.2 The 'Platform' means Grinbid mobile application and related services made available through it. While we maintain an informational website for commercial purposes, transactions, listings, and shopping services are exclusively conducted through the mobile application."
    },
    {
     "p": "1.3 Grinbid Marketplace is the C2C channel where individuals list and buy items from other independent users. GrinDeal is Grinbid's B2C commerce component, where products are offered by Grinbid or an identified business/commercial seller. The checkout and order confirmation must identify the legal seller for each order."
    },
    {
     "p": "1.4 Grinbid may provide listing discovery, account tools, communications, transaction records, payment-provider integrations and Transaction Protection for eligible C2C transactions. Unless an order expressly says otherwise, Grinbid does not provide or operate delivery or logistics for C2C Marketplace transactions."
    },
    {
     "p": "1.5 These Terms should be read with the Privacy Policy and any transaction-specific terms shown before checkout. No policy overrides mandatory rights under Nigerian law."
    }
   ]
  },
  {
   "id": "definitions",
   "title": "Definitions",
   "blocks": [
    {
     "defs": [
      [
       "Buyer",
       "means a user purchasing an item through the Platform."
      ],
      [
       "Seller",
       "means an individual or business offering an item."
      ],
      [
       "Marketplace Listing",
       "means an independent user's C2C listing."
      ],
      [
       "GrinDeal",
       "means the Platform's B2C channel."
      ],
      [
       "Payment Partner",
       "means Monnify and/or another provider identified in the app or checkout."
      ],
      [
       "Wallet",
       "means the balance and ledger feature shown in the app."
      ],
      [
       "Transaction Protection",
       "means Grinbid's process for eligible C2C purchases under these Terms; it is not insurance or an unconditional guarantee."
      ],
      [
       "Delivery Trust Timer (DTT)",
       "means the transaction-specific delivery/confirmation period shown in the app."
      ],
      [
       "Delivery Code (DC)",
       "means a code or equivalent confirmation method enabled for a transaction."
      ],
      [
       "Business Day",
       "means a day other than Saturday, Sunday or a public holiday in Lagos State, Nigeria."
      ]
     ]
    }
   ]
  },
  {
   "id": "acceptance-age-and-accounts",
   "title": "Acceptance, age and accounts",
   "blocks": [
    {
     "p": "3.1 You accept these Terms by creating an account, selecting an acceptance control, placing an order, listing an item or using a feature that requires acceptance. If you disagree, do not use the Platform."
    },
    {
     "p": "3.2 You must be at least 18 years old, have legal capacity to contract and provide accurate information. The Platform is not intended for children under 18."
    },
    {
     "p": "3.3 Keep account information current, protect your credentials and promptly report suspected unauthorized access through in-app support or contact@grinbid.com. Grinbid will never ask you to share your password, PIN or one-time code."
    },
    {
     "p": "3.4 Grinbid or a provider may require identity or business verification before selling, receiving settlement, withdrawing eligible balances, accessing features or exceeding limits. Verification may involve NIN, BVN, identity documents, business documents or account ownership checks. A verification badge is not a guarantee of a user's honesty, product quality or performance."
    }
   ]
  },
  {
   "id": "who-sells-to-the-buyer",
   "title": "Who sells to the buyer?",
   "blocks": [
    {
     "p": "4.1 C2C Marketplace: the independent user named as seller is responsible for ownership, authenticity, description, condition, availability, lawful sale, packaging and agreed handover/delivery. Grinbid is responsible for the Platform services it actually provides, including any applicable Transaction Protection process."
    },
    {
     "p": "4.2 GrinDeal sold by Grinbid: where GRINBID DIGITAL NETWORKS LIMITED is expressly named as seller, Grinbid carries the seller responsibilities that apply under these Terms and Nigerian law, including accurate description, supply and applicable consumer remedies."
    },
    {
     "p": "4.3 GrinDeal sold by a business seller: the business named at checkout is responsible for its goods, representations, fulfilment and seller obligations. Grinbid operates the Platform services described in these Terms."
    },
    {
     "p": "4.4 Checkout and order confirmation must identify the seller. If seller identity is missing or inconsistent, contact support before proceeding. No clause in these Terms removes mandatory consumer rights or permits a seller policy to override rights given by law."
    }
   ]
  },
  {
   "id": "seller-obligations",
   "title": "Seller obligations",
   "blocks": [
    {
     "p": "5.1 Sellers must be legally entitled to sell each item and provide truthful, complete, current information, including condition, defects, accessories, price and availability."
    },
    {
     "p": "5.2 Sellers must not list counterfeit, stolen, unlawful, unsafe or prohibited items; misrepresent origin or condition; manipulate reviews or metrics; or use another person's identity."
    },
    {
     "p": "5.3 Sellers must respond reasonably to order and dispute requests, provide genuine evidence and comply with applicable consumer, product-safety, tax and intellectual-property laws."
    },
    {
     "p": "5.4 Sellers must not induce buyers to bypass Platform payment or protection controls. Transactions completed outside the Platform are not covered by Transaction Protection."
    },
    {
     "p": "5.5 Grinbid may request evidence of ownership, authenticity, stock, business status or fulfilment. Verification does not amount to a warranty by Grinbid."
    }
   ]
  },
  {
   "id": "buyer-obligations",
   "title": "Buyer obligations",
   "blocks": [
    {
     "p": "6.1 Review the listing, seller identity, price, condition, location, handover/delivery arrangements and checkout terms before paying."
    },
    {
     "p": "6.2 Provide accurate contact and delivery information, cooperate reasonably with fulfilment and promptly report non-delivery, material misdescription, damage or other eligible problems."
    },
    {
     "p": "6.3 Do not submit fabricated evidence, make knowingly false disputes, abuse refunds or promotions, or collude to manipulate records or bonuses."
    },
    {
     "p": "6.4 If you transact or pay outside the Platform, Grinbid may be unable to verify the transaction or provide Transaction Protection or recovery assistance."
    }
   ]
  },
  {
   "id": "listings-prices-and-orders",
   "title": "Listings, prices and orders",
   "blocks": [
    {
     "p": "7.1 Listings are supplied by users or the named business seller. Grinbid may moderate or remove listings but does not guarantee every listing has been independently inspected."
    },
    {
     "p": "7.2 Sellers are responsible for listing accuracy. Prices, fees, tax, stock status and any delivery charges must be shown before payment. The checkout states whether applicable charges are included."
    },
    {
     "p": "7.3 An order is subject to payment confirmation and any order acceptance shown in the app. A pending screen or user-submitted transfer screenshot alone is not conclusive proof of payment."
    },
    {
     "p": "7.4 We may cancel an order before fulfilment for stock unavailability, a clear pricing or technical error, suspected fraud, unlawful activity, provider restriction or another legitimate reason. If a paid order is cancelled, we will arrange an appropriate refund subject to law and provider processing."
    }
   ]
  },
  {
   "id": "payments-and-providers",
   "title": "Payments and providers",
   "blocks": [
    {
     "p": "8.1 Payments are processed through the methods and providers made available in the app. Providers may apply their own terms, verification, limits, settlement rules, reversal rights and compliance controls."
    },
    {
     "p": "8.2 A payment is confirmed only when the Platform receives reliable confirmation from the relevant provider. Do not rely on a screenshot alone."
    },
    {
     "p": "8.3 A provider may delay, reject, reverse or restrict a payment under its rules, applicable law, fraud controls, verification requirements or technical conditions. Grinbid cannot promise to override a provider's legal or contractual controls."
    },
    {
     "p": "8.4 Refunds normally return to the original payment method or another verified destination permitted by the provider and law. Bank/provider processing may add time."
    },
    {
     "p": "8.5 Any transaction, protection, seller, subscription or other fee must be shown before the user confirms the relevant transaction. These Terms do not create a numeric fee where none is displayed in the app."
    }
   ]
  },
  {
   "id": "transaction-protection-for-eligible-c2c-orders",
   "title": "Transaction Protection for eligible C2C orders",
   "blocks": [
    {
     "p": "9.1 Transaction Protection applies only where the app or checkout expressly marks a Grinbid Marketplace transaction as eligible. It does not automatically apply to GrinDeal, off-platform payments or excluded transactions."
    },
    {
     "p": "9.2 For an eligible transaction, the app may show a payment status such as \"locked\" or \"pending\" while fulfilment and the confirmation period are underway. This status records the transaction process; it does not mean the user owns a bank account operated by Grinbid."
    },
    {
     "p": "9.3 The app displays the applicable DTT/confirmation period and the event from which it applies, such as the seller marking an item delivered or a delivery record being received. The period is transaction-specific."
    },
    {
     "p": "9.4 Where enabled, the buyer should present the Delivery Code only after delivery is concluded. A buyer must not provide it before delivery happens, and a seller must not pressure a buyer to confirm prematurely."
    },
    {
     "p": "9.5 If the buyer confirms delivery receipt, or the applicable period expires without an eligible dispute, Grinbid may initiate seller settlement under the transaction record, these Terms and provider rules. Expiry does not prevent a lawful fraud, compliance, chargeback or court-order hold."
    },
    {
     "p": "9.6 If an eligible dispute is raised within the displayed period, settlement may be paused while Grinbid reviews the evidence. Buyers should provide the order reference and a clear explanation; sellers may provide evidence of description, dispatch, handover or delivery."
    },
    {
     "p": "9.7 Eligible grounds may include non-delivery, material difference from the listing, material misdescription, material damage or missing parts. Protection does not ordinarily cover change of mind on C2C items, issues accurately disclosed before purchase, issues accepted after inspection or payments outside the Platform, unless law or transaction terms require otherwise."
    },
    {
     "p": "9.8 Grinbid will assess available records and evidence reasonably. Possible outcomes include release of an eligible amount, a full or partial refund, or a request for more evidence. Outcomes may be affected by provider limitations and mandatory law."
    },
    {
     "p": "9.9 Transaction Protection is not insurance or an unconditional guarantee."
    },
    {
     "p": "9.10 If a provider restricts or suspends a payment, Grinbid may be unable to complete release or refund immediately. We will take reasonable steps to communicate material delays and follow up with the provider."
    }
   ]
  },
  {
   "id": "disputes-and-reviews",
   "title": "Disputes and reviews",
   "blocks": [
    {
     "p": "10.1 Raise disputes through the app or support within the period displayed for the transaction, subject to mandatory legal rights."
    },
    {
     "p": "10.2 Grinbid may review listings, in-app chats, transaction status, provider records, delivery evidence, photographs, videos and other relevant information. We may request further information and decide on available evidence if a party does not respond after a reasonable opportunity."
    },
    {
     "p": "10.3 We will communicate the outcome and, where reasonably practicable, a brief reason. A user may request internal review through support within the period shown in the decision notice. This does not prevent statutory complaints or court action."
    },
    {
     "p": "10.4 We may restrict accounts or transactions where there is credible evidence of fraud, fabricated evidence, collusion or abuse. Restrictions must not be used to forfeit money properly due to a user."
    }
   ]
  },
  {
   "id": "wallet-and-balances",
   "title": "Wallet and balances",
   "blocks": [
    {
     "p": "11.1 What it is: Grinbid's ledger system displays transaction statuses via Locked and Available balances. The Wallet is a closed-loop balance for an internal record-keeping mechanism for paying eligible purchases and permitted charges on Grinbid. It is not a bank account, a deposit, a savings product or an investment, does not earn interest, and is not covered by NDIC deposit insurance. It is not needed for Transaction Protection."
    },
    {
     "p": "11.2 Where Your Money Is Held: Payments are processed through Grinbid's Payment Partner. Grinbid maintains an internal wallet ledger recording users' available and locked balances. Seller proceeds remain locked pending transaction fulfilment and may be released or refunded in accordance with these Terms. Eligible available balances may be withdrawn to a user's designated bank account through the Payment Partner, subject to applicable verification, processing requirements and these Terms."
    },
    {
     "p": "11.3 Funding and limits: You may top up by supported methods. Limits on balance and monthly usage may depend on verification permitted by the payment provider and are shown in the app. We may require additional verification when required."
    },
    {
     "p": "11.4 Use: You may use the Wallet only on Grinbid. The Wallet does not support user-to-user transfers or cash payments to third parties."
    },
    {
     "p": "11.5 Withdrawal, Settlement Controls, and Auto-Sweep Policy: Disbursing funds from an Available Balance to a personal bank account is strictly subjected to identity verification, bank account ownership checks, third-party provider processing schedules, transaction velocity limits, and applicable Nigerian law. All processing fees and transaction thresholds are displayed within the app; estimated settlement timelines are operational guidelines and do not constitute a guarantee of commercial bank clearing times. To maintain continuous regulatory compliance with payment processing frameworks and prevent long-term public deposit holding, the platform enforces a mandatory Auto-Sweep Policy. If funds remain in a user's Available Balance for more than fourteen (14) consecutive days without a manual withdrawal request, Grinbid reserves the right to automatically initiate an outbound payout via our integrated payment provider."
    },
    {
     "p": "11.6 Grinbid Transaction Bonus (GTB): Grinbid may credit buyers and sellers with a Grinbid Transaction Bonus following eligible completed transactions. GTB credits are withdrawable through the Payment Partner, subject to applicable verification and withdrawal requirements. Grinbid may withhold or reverse bonuses linked to fraudulent, collusive, cancelled, reversed, or otherwise ineligible transactions."
    },
    {
     "p": "11.7 Refunds and reversals: Refunds for Wallet purchases return to the Wallet. We may reverse or hold Wallet credits that result from error, failed top-ups, fraud or chargebacks, and tell you why."
    },
    {
     "p": "11.8 Closure and dormancy: if you close your account, we will return your Wallet Balance in accordance with Section 11.5. If a Wallet remains inactive with no qualifying transactions or login activity for twelve (12) consecutive months, we will send a notification to your registered email address and provide thirty (30) calendar days from the date of the notice for you to claim or withdraw the balance. After this period, unclaimed funds will be handled in strict compliance with applicable Nigerian regulatory requirements."
    },
    {
     "p": "11.9 Freezes. We may freeze a Wallet for suspected fraud, unauthorised access, legal orders or verification failures. We will tell you the reason unless the law prevents it, and release it promptly when the concern is resolved."
    }
   ]
  },
  {
   "id": "returns-cancellations-and-refunds",
   "title": "Returns, cancellations and refunds",
   "blocks": [
    {
     "p": "12.1 Rights depend on order type, named seller, reason and applicable law. Product-specific terms shown before checkout apply only to the extent consistent with mandatory law."
    },
    {
     "p": "12.2 For C2C orders, a change-of-mind return is not automatically available unless the listing or an applicable policy allows it. This does not remove remedies required by law or available under Transaction Protection."
    },
    {
     "p": "12.3 For GrinDeal, the named business seller, or Grinbid where it is named seller, must honour applicable repair, replacement, return or refund rights under Nigerian law and the terms shown before purchase. A seller policy cannot reduce mandatory rights."
    },
    {
     "p": "12.4 Submit cancellation requests through the app or support. Cancellation may depend on whether the order has been accepted, dispatched or fulfilled and on applicable law. Where a refund is due, Grinbid will initiate it through an available payment route."
    },
    {
     "p": "12.5 Provider and bank processing may affect refund timing."
    }
   ]
  },
  {
   "id": "delivery-and-handover",
   "title": "Delivery and handover",
   "blocks": [
    {
     "p": "13.1 For C2C orders, buyer and seller are responsible for agreeing on lawful handover/delivery unless the order expressly identifies a third-party delivery service. Grinbid does not provide its own logistics by default."
    },
    {
     "p": "13.2 Any delivery fee, provider, estimated time, tracking method and responsible party should be stated in their direct communications, where applicable. A third-party provider may apply its own terms."
    },
    {
     "p": "13.3 For GrinDeal, the seller responsible for delivery and the arrangement must be identified in the offer or checkout. Grinbid is responsible for delivery only where Grinbid is the seller or the order expressly states Grinbid provides or arranges that service."
    },
    {
     "p": "13.4 Users must provide accurate handover information and keep reasonable evidence. Delivery records may be considered alongside other evidence and are not necessarily conclusive in every case."
    }
   ]
  },
  {
   "id": "fees-and-promotions",
   "title": "Fees and promotions",
   "blocks": [
    {
     "p": "14.1 The Platform may offer free features, verification, promotion or other paid features. Before purchase, the app must display the price, period, renewal terms, cancellation method and material restrictions."
    },
    {
     "p": "14.2 Paid features are governed by the terms shown at purchase. Cancelling renewal does not automatically refund a period already started unless the displayed terms or law provide otherwise."
    },
    {
     "p": "14.3 Promotions and bonuses are subject to stated eligibility and expiry terms. We may refuse or reverse a promotion for fraud, abuse, multiple-account activity or material error, subject to law."
    }
   ]
  },
  {
   "id": "prohibited-conduct-and-items",
   "title": "Prohibited conduct and items",
   "blocks": [
    {
     "p": "15.1 Prohibited conduct includes impersonation, fraud, threats, harassment, manipulation of ratings, unauthorised access, data scraping, security interference, and attempts to bypass payment or protection controls."
    },
    {
     "p": "15.2 Prohibited items include stolen goods; counterfeit or pirated goods; illegal drugs and controlled substances; unlawful or restricted supplements and regulated products; weapons, ammunition and explosives; human organs or remains; protected wildlife and unlawful animal products; government identification or official documents; hazardous, flammable or radioactive materials; unlawfully obtained personal data; unlawful exploitative content; counterfeit currency; and items or services prohibited by law or a lawful Platform notice."
    },
    {
     "p": "15.3 We may remove content, cancel orders, restrict accounts, preserve relevant records, place a permitted hold on a transaction and report suspected unlawful conduct to authorities."
    }
   ]
  },
  {
   "id": "user-content-reviews-and-intellectual-property",
   "title": "User content, reviews and intellectual property",
   "blocks": [
    {
     "p": "16.1 You retain ownership of content you submit. You grant Grinbid a non-exclusive, worldwide, royalty-free licence to host, store, reproduce, display, adapt and use it as reasonably necessary to operate, secure, improve and promote the Platform, including displaying listings. The licence ends for ordinary active use when content is removed, except for backups, legal records, dispute evidence and copies already lawfully distributed."
    },
    {
     "p": "16.2 You must have the rights needed to submit content and must not upload unlawful content or another person's personal data/image without a lawful basis."
    },
    {
     "p": "16.3 Ratings and reviews must reflect genuine experience. Fake reviews, paid manipulation, threats and reviews of transactions that did not occur are prohibited. A genuine negative review will not be removed solely because a seller dislikes it."
    },
    {
     "p": "16.4 Grinbid's name, branding, software, interface and Platform materials belong to Grinbid or its licensors. Copying, reverse engineering, distributing or commercially exploiting them is prohibited except as permitted by law or in writing."
    }
   ]
  },
  {
   "id": "suspension-termination-and-appeals",
   "title": "Suspension, termination and appeals",
   "blocks": [
    {
     "p": "17.1 We may suspend, limit or terminate an account, listing, transaction or feature where reasonably necessary for suspected fraud, serious or repeated breach, unlawful activity, security risk, payment irregularity, verification failure, provider restriction, risk to users or legal/regulatory requirements."
    },
    {
     "p": "17.2 Where reasonably practicable and lawful, we will explain the reason and steps available. We may act first and notify later where urgent action is needed or the law requires confidentiality."
    },
    {
     "p": "17.3 Appeals may be submitted through in-app support or contact@grinbid.com."
    },
    {
     "p": "17.4 Account closure does not cancel obligations relating to orders, refunds, disputes, reversals or legal claims. Funds properly due will not be forfeited merely because an account is closed, but lawful holds and unresolved liabilities may delay release."
    }
   ]
  },
  {
   "id": "privacy",
   "title": "Privacy",
   "blocks": [
    {
     "p": "The Privacy Policy explains personal-data collection, use, sharing, retention and user rights. It does not reduce rights under the Nigeria Data Protection Act 2023 or other applicable law."
    }
   ]
  },
  {
   "id": "disclaimers-and-liability",
   "title": "Disclaimers and liability",
   "blocks": [
    {
     "p": "19.1 The Platform is provided with reasonable care and skill, but uninterrupted availability, error-free operation and every user's conduct cannot be guaranteed. Listings and seller statements are primarily supplied by the seller."
    },
    {
     "p": "19.2 Grinbid is not the seller of a C2C item solely because it hosts a listing, facilitates communications or operates Transaction Protection. This does not exclude responsibility for Grinbid's own services or any mandatory legal duty."
    },
    {
     "p": "19.3 Where Grinbid acts as the direct seller for a GrinDeal B2C transaction, Grinbid's aggregate liability for any direct loss or damage arising out of or in connection with the purchase of goods shall be strictly capped at and limited to the total purchase price paid by the buyer for the specific order giving rise to the claim, except where mandatory consumer protection laws under Nigerian law provide otherwise."
    },
    {
     "p": "19.4 Where Grinbid is the named seller for a GrinDeal order, this section does not remove Grinbid's seller obligations."
    }
   ]
  },
  {
   "id": "complaints-changes-and-governing-law",
   "title": "Complaints, changes and governing law",
   "blocks": [
    {
     "p": "20.1 Contact in-app support or contact@grinbid.com for order, account or service complaints. Include the order reference and relevant details. Statutory complaint routes remain available."
    },
    {
     "p": "20.2 We may update these Terms for product, security, provider or legal changes. Material changes will be notified in the app or by email where reasonably practicable. Changes do not retrospectively remove accrued statutory rights."
    },
    {
     "p": "20.3 These Terms are governed by the laws of the Federal Republic of Nigeria. In the event of any dispute, claim, or controversy arising out of or relating to these Terms, the parties shall first use their best endeavors to settle the matter amicably through good-faith negotiations via in-app support within thirty (30) days of receiving written notice of the dispute. If the dispute is not resolved amicably within that period, either party may refer the matter to formal mediation in Lagos State, Nigeria, before resorting to litigation. Subject to mandatory jurisdiction and dispute-resolution rights, unresolved disputes may ultimately be brought before a competent Nigerian court."
    }
   ]
  },
  {
   "id": "contact",
   "title": "Contact",
   "blocks": [
    {
     "p": "GRINBID DIGITAL NETWORKS LIMITED. Email: contact@grinbid.com. Registered address: 52 Omorinre Johnson Street, Lekki Phase 1, Lagos State, Nigeria."
    }
   ]
  }
 ]
};
