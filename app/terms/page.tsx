import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { terms, type Block } from "./terms-content";

export const metadata: Metadata = {
  title: "Terms of Use - Grinbid",
  description:
    "The terms for using Grinbid Marketplace (C2C) and GrinDeal (B2C), operated by GRINBID DIGITAL NETWORKS LIMITED.",
};

// Links the contact email and the Privacy Policy.
function rich(text: string): ReactNode[] {
  return text.split(/(contact@grinbid\.com|Privacy Policy)/g).map((part, i) => {
    if (part === "contact@grinbid.com") return <a key={i} href="mailto:contact@grinbid.com">{part}</a>;
    if (part === "Privacy Policy") return <a key={i} href="/privacy">{part}</a>;
    return part;
  });
}

// Section 11 clauses start with a short heading ("11.2 Where Your Money Is Held: ...").
const LABELLED = /^(\d+\.\d+)\s+([A-Z][^.:]{2,70}?)([:.])\s+(.*)$/;

function paragraph(text: string, labelled: boolean, key: number) {
  const m = labelled ? text.match(LABELLED) : null;
  if (!m) return <p key={key}>{rich(text)}</p>;
  return (
    <p key={key}>
      {m[1]}{" "}
      <strong>
        {m[2]}
        {m[3]}
      </strong>{" "}
      {rich(m[4])}
    </p>
  );
}

function renderBlocks(blocks: Block[], labelled: boolean) {
  return blocks.map((block, i) =>
    "p" in block ? (
      paragraph(block.p, labelled, i)
    ) : (
      <ul key={i}>
        {block.defs.map(([term, meaning]) => (
          <li key={term}>
            <strong>{term}</strong>{" "}
            {rich(meaning)}
          </li>
        ))}
      </ul>
    ),
  );
}

const sections: LegalSection[] = terms.sections.map((s) => ({
  id: s.id,
  title: s.title,
  body: <>{renderBlocks(s.blocks, s.id === "wallet-and-balances")}</>,
}));

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="10 December 2026"
      intro={
        <>
          <p className="text-sm font-semibold uppercase tracking-wider text-gb-faint">GRINBID DIGITAL NETWORKS LIMITED</p>
          <p>{rich(terms.intro)}</p>
        </>
      }
      sections={sections}
    />
  );
}
