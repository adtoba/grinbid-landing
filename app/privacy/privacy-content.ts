// Privacy Policy text, from Grinbid_PP.docx (GRINBID DIGITAL NETWORKS LIMITED).
// Edit the wording here; app/privacy/page.tsx only lays it out.

export type Block = { p: string } | { list: string[] } | { defs: [string, string][] };

export const privacy: {
  intro: { takeaways: [string, string][]; p: string };
  sections: { id: string; title: string; blocks: Block[] }[];
} = {
 "intro": {
  "takeaways": [
   [
    "What we collect",
    "We collect your account details, identity and verification data (such as NIN/BVN where required), transaction history, in-app messages, and device/location information."
   ],
   [
    "How we use it",
    "We use your data to operate the Grinbid C2C marketplace and GrinDeal B2C services, process payments safely, verify sellers, prevent fraud, and comply with Nigerian laws (including the NDPA)."
   ],
   [
    "Who we share it with",
    "We share data only when necessary with payment processors, identity verification partners, delivery providers, and the other party involved in your transaction. We do not sell your personal data."
   ],
   [
    "Your rights",
    "You have the right to access, correct, or request deletion of your personal data. You can manage your preferences or exercise your rights by contacting contact@grinbid.com."
   ]
  ],
  "p": "This Privacy Policy explains how GRINBID DIGITAL NETWORKS LIMITED handles personal data when people use the Grinbid mobile application and related services, including Grinbid Marketplace (C2C) and GrinDeal (B2C). Read it with the Terms of Use."
 },
 "sections": [
  {
   "id": "responsible",
   "title": "Who is responsible for your data?",
   "blocks": [
    {
     "p": "1.1 The data controller for the Platform is GRINBID DIGITAL NETWORKS LIMITED (RC 9720545), with its registered address stated as 52 Omorinre Johnson Street, Lekki Phase 1, Lagos State, Nigeria."
    },
    {
     "p": "1.2 \"Grinbid\", \"we\", \"us\" and \"our\" mean the company. \"Platform\" means the Grinbid mobile application and related marketplace and commerce services made available through it."
    },
    {
     "p": "1.3 Grinbid operates a C2C marketplace and GrinDeal, a B2C commerce channel. Depending on the transaction, Grinbid may act as marketplace operator, seller, or provider of transaction-support services. The seller named at checkout is responsible for personal data it receives and processes for its own seller obligations, subject to law."
    },
    {
     "p": "1.4 Privacy requests: contact@grinbid.com."
    }
   ]
  },
  {
   "id": "legal",
   "title": "Legal framework and principles",
   "blocks": [
    {
     "p": "We aim to handle personal data in accordance with the Nigeria Data Protection Act 2023 (NDPA), applicable regulations and Nigeria Data Protection Commission (NDPC) guidance, and other applicable Nigerian laws. We aim to collect data for specific purposes, limit collection to what is necessary, keep it accurate where practicable, protect it with appropriate safeguards and retain it only as long as needed or legally required."
    },
    {
     "p": "The lawful basis for each use depends on the circumstances and may include performance of a contract, compliance with a legal obligation, consent or legitimate interests that do not override your rights. Where we rely on consent, you may withdraw it without affecting processing that was lawful before withdrawal."
    }
   ]
  },
  {
   "id": "collect",
   "title": "Personal data we may collect",
   "blocks": [
    {
     "defs": [
      [
       "Account and contact data",
       "name, phone number, email, username, date of birth where required, profile image, account type and settings. Source: you."
      ],
      [
       "Identity and business verification data",
       "identity-document details, NIN/BVN where required, identity-document image, selfie/liveness result, business name, business registration records and verified payout-account details. Source: you and approved verification/payment providers."
      ],
      [
       "Listing and marketplace data",
       "product photos/descriptions, category, condition, price, stock, seller-provided location, offers, ratings, reviews and transaction history. Source: you and other users."
      ],
      [
       "Messages and dispute evidence",
       "in-app chats, offers, support messages, photos, videos, delivery evidence and statements submitted in a dispute. Source: you, other transaction participants and support personnel."
      ],
      [
       "Payment and balance data",
       "transaction amount, reference, payment method, status, date/time, refund or reversal status, balance entries and withdrawal status. We do not intend to collect or store full card credentials where the payment provider handles them. Source: you and payment providers."
      ],
      [
       "Order and Transaction Protection data",
       "order record, protection eligibility, locked/pending status, delivery confirmation, DTT status, delivery-code status, dispute evidence, decision and outcome. Source: you, other users, the Platform and relevant providers."
      ],
      [
       "Delivery and recipient data",
       "recipient name, phone number, handover/delivery location, instructions, proof of handover and delivery status where relevant. Source: you, the other user and any delivery provider used for that order."
      ],
      [
       "Device and technical data",
       "device type, operating system, app version, IP address, device identifiers, login/session data, crash reports, diagnostics and security events. Source: automatically from your device and Platform use."
      ],
      [
       "Location data",
       "location entered in a listing or transaction and approximate or precise device location if a feature requests it and you permit it. Source: you and your device."
      ],
      [
       "Support and complaint data",
       "messages to support, complaint records, call notes where applicable, feedback and case history. Source: you and our support team."
      ],
      [
       "Fraud and security signals",
       "unusual transaction patterns, account-linkage signals, device reputation, verification outcomes and suspected misuse indicators. Source: our systems and relevant providers."
      ]
     ]
    }
   ]
  },
  {
   "id": "sensitive",
   "title": "Sensitive data and identity verification",
   "blocks": [
    {
     "p": "4.1 Identity verification may be required for sellers, withdrawals, higher limits, fraud prevention or provider compliance. Depending on the feature and provider, it may involve NIN, BVN, identity documents, business documents or a facial image/selfie/liveness check."
    },
    {
     "p": "4.2 We use identity data for specified purposes such as verification, account security, fraud prevention, payment/withdrawal eligibility, dispute handling and compliance. We do not use identity numbers for unrelated advertising."
    },
    {
     "p": "4.3 If biometric information is processed, Grinbid will identify and document the applicable lawful basis, provide required notices, obtain explicit consent where required, restrict access, assess risks and apply the retention set out in the section \"How long we keep data\"."
    },
    {
     "p": "4.4 Some verification may be performed directly by a payment or verification provider under its own terms and privacy notice. That provider may have independent legal obligations and may act as a separate controller for some processing."
    }
   ]
  },
  {
   "id": "purposes",
   "title": "Why we use personal data",
   "blocks": [
    {
     "defs": [
      [
       "Account creation, administration and security",
       "account, contact, device and login data. Potential basis: contract and legitimate interests in account security."
      ],
      [
       "Operate C2C listings, offers and communications",
       "account, listing, location and message data. Potential basis: contract and legitimate interests in running a safe marketplace."
      ],
      [
       "Operate GrinDeal B2C orders",
       "account, order, payment, seller and fulfilment data. Potential basis: contract and legal obligation where applicable."
      ],
      [
       "Verify sellers and withdrawals",
       "identity, business, payout and verification data. Potential basis: contract, legal obligation, legitimate interests in fraud prevention and consent where required for sensitive/biometric processing."
      ],
      [
       "Process payments, refunds, balances and settlement",
       "payment, account, order and balance data. Potential basis: contract, legal obligation and legitimate interests in resolving transaction issues."
      ],
      [
       "Operate Transaction Protection and resolve disputes",
       "order, chat, payment status, delivery evidence and dispute records. Potential basis: contract and legitimate interests in fair dispute resolution and fraud prevention."
      ],
      [
       "Prevent fraud, abuse and unlawful activity",
       "transaction, device, identity and risk signals. Potential basis: legal obligation where applicable and legitimate interests."
      ],
      [
       "Support and complaints",
       "contact, order, chat and support records. Potential basis: contract, legitimate interests and legal obligation where applicable."
      ],
      [
       "Service and security notices",
       "contact and account/transaction data. Potential basis: contract, legal obligation and legitimate interests in service security."
      ],
      [
       "Improve reliability and understand usage",
       "technical, diagnostic and usage data. Potential basis: legitimate interests and consent where required for non-essential analytics/tracking."
      ],
      [
       "Marketing",
       "contact details, preferences and limited usage or purchase information. Potential basis: consent or another lawful basis where permitted; an opt-out will be provided."
      ],
      [
       "Legal duties and claims",
       "relevant records required for the matter. Potential basis: legal obligation and legitimate interests."
      ]
     ]
    }
   ]
  },
  {
   "id": "c2c-b2c",
   "title": "C2C Marketplace and GrinDeal B2C",
   "blocks": [
    {
     "p": "6.1 C2C transactions. When you buy from an independent user, we process data to display listings, enable communications, record orders, support payment and Transaction Protection where applicable, and investigate disputes. The seller may receive information reasonably necessary to complete the transaction, such as the buyer's name, contact details and agreed handover/delivery information."
    },
    {
     "p": "6.2 GrinDeal transactions. GrinDeal is the Platform's B2C component. The seller for each order must be identified at checkout. If Grinbid is the seller, Grinbid processes data needed to supply the goods, support fulfilment and handle returns/refunds. If a business seller is named, that seller receives the data needed to fulfil the order and comply with its legal duties."
    },
    {
     "p": "6.3 Sellers must not use transaction data for unrelated marketing or share it for unrelated purposes without a lawful basis. If you believe a seller has misused your information, contact Grinbid so we can investigate and take appropriate Platform action where warranted."
    }
   ]
  },
  {
   "id": "sharing",
   "title": "Sharing personal data",
   "blocks": [
    {
     "p": "We may share personal data only as reasonably necessary with:"
    },
    {
     "defs": [
      [
       "Payment providers and financial institutions",
       "includes third-party where used, to process payments, refunds, reversals, verification and permitted withdrawals."
      ],
      [
       "Identity and business verification providers",
       "to check identity, account ownership or business status."
      ],
      [
       "Technology and infrastructure providers",
       "that host, secure, monitor or support the app and its communications."
      ],
      [
       "Communications providers",
       "used for transactional messages, one-time codes or support communications where enabled."
      ],
      [
       "The buyer or seller",
       "involved in a transaction, to the extent needed to complete the order, communicate, provide evidence or resolve a dispute."
      ],
      [
       "Business sellers, fulfillment partners or delivery providers",
       "where the particular GrinDeal offer or transaction uses them and data is needed to fulfil the order."
      ],
      [
       "Professional advisers, auditors and service providers",
       "where reasonably required and subject to appropriate confidentiality and safeguards."
      ],
      [
       "Law enforcement, courts, regulators or public authorities",
       "where required by law or valid legal process, or to protect rights, safety or security."
      ],
      [
       "A successor or buyer",
       "in a merger, financing, restructuring or sale of business assets, subject to appropriate safeguards and law."
      ]
     ]
    },
    {
     "p": "We do not sell personal data to advertisers. We do not share personal data for a third party's independent marketing unless there is a lawful basis and any required notice or choice is provided."
    }
   ]
  },
  {
   "id": "transfers",
   "title": "International data transfers",
   "blocks": [
    {
     "p": "Some technology or service providers may process data outside Nigeria. We will transfer personal data internationally only where permitted by the NDPA, such as where adequate protection or appropriate safeguards apply, or another lawful transfer condition is met. For a current list of our infrastructure partners, data processors and hosting locations, contact us at contact@grinbid.com. You may contact us for information about relevant safeguards, subject to legal and security limitations."
    }
   ]
  },
  {
   "id": "permissions",
   "title": "App permissions, analytics and tracking",
   "blocks": [
    {
     "p": "The mobile app may use device storage, diagnostic tools, analytics or similar technologies to keep the app secure, remember settings and understand reliability. If non-essential tracking or analytics requires consent under applicable law or platform rules, we will request it and provide a way to change the choice. Device location is used only where a feature requests it and you grant permission. You can manage location permissions in your device settings, although some features may then be limited."
    }
   ]
  },
  {
   "id": "automated",
   "title": "Automated checks and human review",
   "blocks": [
    {
     "p": "We may use automated rules or tools to flag suspicious logins, payments, listings, accounts or transaction patterns. A flag may lead to extra verification, a transaction delay or temporary restriction. Where a decision has legal or similarly significant effects and applicable law provides a right to human involvement or review, you may request review by a person, ask for an explanation where available and challenge the decision."
    }
   ]
  },
  {
   "id": "visibility",
   "title": "Public profiles, chats and transaction visibility",
   "blocks": [
    {
     "p": "11.1 Depending on the feature and your settings, other users may see your username or seller name, profile image, verification status, seller trust indicators, transaction-count indicators, ratings, reviews, listing content and seller-provided location. We do not intend to display full payment credentials or private account balances publicly."
    },
    {
     "p": "11.2 In-app chats are visible to the other participant and may be accessible to authorised Grinbid personnel or systems for support, dispute resolution, fraud prevention, safety, enforcement of the Terms and compliance with law. Do not send passwords, PINs, one-time codes or unnecessary sensitive information in chats."
    },
    {
     "p": "11.3 Other users may copy or retain public-facing content. Removing content from the app may not remove copies already lawfully shared, backups or transaction records that must be retained."
    }
   ]
  },
  {
   "id": "security",
   "title": "Data security",
   "blocks": [
    {
     "p": "We use technical and organisational measures appropriate to the nature and risk of the data processed. Depending on the system, measures may include access controls, encryption, restricted staff permissions, authentication controls, security logging, monitoring, backups, confidentiality obligations, provider due diligence and security testing."
    },
    {
     "p": "No online service can promise absolute security. Use a strong password, protect your device and report suspected account compromise."
    }
   ]
  },
  {
   "id": "breaches",
   "title": "Personal data breaches",
   "blocks": [
    {
     "p": "If we become aware of a personal data breach, we will assess it promptly, contain it where possible, investigate likely impact and take steps to reduce harm. Where notification to the NDPC or affected individuals is required by the NDPA or other applicable law, we will notify within the applicable legal timeframe and provide the information required."
    }
   ]
  },
  {
   "id": "retention",
   "title": "How long we keep data",
   "blocks": [
    {
     "defs": [
      [
       "Account and Profile Data",
       "Retained for the active lifetime of your account, and deleted or anonymized 3 years after account closure, unless a longer retention period is required for legal or tax compliance."
      ],
      [
       "Identity Verification & KYC Records (NIN/BVN)",
       "Retained for 5 years following account closure or last transaction, in compliance with applicable financial regulations and anti-money laundering guidelines."
      ],
      [
       "Biometric Liveness Data",
       "Raw facial imagery/liveness capture data is deleted immediately upon successful verification; only verification result status and non-biometric audit logs are retained."
      ],
      [
       "Transaction, Order, and Payment Records",
       "Retained for 6 years from the date of the transaction to satisfy Nigerian tax, accounting, and legal obligations."
      ],
      [
       "In-App Chats and Dispute Evidence",
       "Retained for 3 years following the final resolution of the dispute or order completion to handle potential chargebacks or legal claims."
      ],
      [
       "Support and Complaint Records",
       "Retained for 3 years from the date the support ticket is closed."
      ],
      [
       "Device, Technical, and Diagnostic Logs",
       "Retained for up to 12 months, after which they are aggregated or permanently anonymized."
      ]
     ]
    }
   ]
  },
  {
   "id": "rights",
   "title": "Your data protection rights",
   "blocks": [
    {
     "p": "Subject to the NDPA and applicable exceptions, you may have the right to be informed about use of your data; request access and a copy; correct inaccurate or incomplete data; request deletion where permitted; request restriction in certain circumstances; object to processing based on legitimate interests and to direct marketing; request portability where legal conditions apply; withdraw consent where processing relies on consent; request human review or challenge certain solely automated decisions where the law provides that right; and complain to the NDPC or another competent authority."
    },
    {
     "p": "To exercise a right, contact contact@grinbid.com or use an in-app setting where available. We may need to verify your identity. Some information may need to be retained to meet legal duties, process an open transaction, investigate fraud or defend a claim. If we cannot comply, we will explain why where required by law."
    }
   ]
  },
  {
   "id": "deletion",
   "title": "Account closure and deletion requests",
   "blocks": [
    {
     "p": "You may request account closure or deletion through the app where available or by contacting us. We may need to complete or secure open orders, disputes, refunds, withdrawals or legally required records first. After closure, we will delete or anonymise data that is no longer needed and retain only what is permitted or required by law. Deleting the app from your device does not itself delete your account or personal data."
    },
    {
     "p": "Step-by-step instructions are at grinbid.com/delete-account."
    }
   ]
  },
  {
   "id": "children",
   "title": "Children",
   "blocks": [
    {
     "p": "The Platform is intended for people aged 18 and over. We do not knowingly offer accounts to children under 18. If we learn that an under-18 individual has created an account, we may restrict it and take appropriate steps to delete their data unless information must be retained by law or to address a safety or legal issue."
    }
   ]
  },
  {
   "id": "other-people",
   "title": "Data about other people",
   "blocks": [
    {
     "p": "If you provide another person's information, such as a recipient's phone number or delivery location, you must have a lawful basis to provide it and tell that person about the use where required. Provide only information reasonably necessary for the transaction. We use recipient data for fulfilment, communication, safety and dispute resolution as applicable."
    }
   ]
  },
  {
   "id": "third-party",
   "title": "Third-party services and other users",
   "blocks": [
    {
     "p": "The Platform may rely on third-party payment, identity, hosting, communications, analytics or other services. Providers may process data under their own privacy notices and may have independent legal obligations. Where we link to a third-party service, its privacy policy applies to its processing. This Policy does not govern a seller's independent systems, but Grinbid may take Platform action where a seller misuses transaction data or breaches the Terms."
    }
   ]
  },
  {
   "id": "marketing",
   "title": "Marketing communications",
   "blocks": [
    {
     "p": "We may send service messages about account security, transactions, payments, disputes, policy changes and essential Platform operations. Where permitted, we may send marketing or promotional communications. You can opt out through the method provided or by contacting us. Opting out of marketing does not stop essential service or security messages."
    }
   ]
  },
  {
   "id": "contact",
   "title": "Complaints and contact",
   "blocks": [
    {
     "p": "For questions or complaints about personal data, contact GRINBID DIGITAL NETWORKS LIMITED at contact@grinbid.com. Include enough detail for us to identify the issue, but do not send passwords or one-time codes. You may also complain to the Nigeria Data Protection Commission or seek another remedy available under law. Registered address: 52 Omorinre Johnson Street, Lekki Phase 1, Lagos State, Nigeria."
    }
   ]
  },
  {
   "id": "changes",
   "title": "Changes to this Policy",
   "blocks": [
    {
     "p": "We may update this Policy to reflect changes in the app, processing practices, service providers or law. We will update the effective date and provide notice of material changes through the app, email or another reasonable channel where required. If a new purpose requires consent, we will request consent before processing on that basis."
    }
   ]
  }
 ]
};
