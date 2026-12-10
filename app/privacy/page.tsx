import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { privacy, type Block } from "./privacy-content";

export const metadata: Metadata = {
  title: "Privacy Policy - Grinbid",
  description:
    "How GRINBID DIGITAL NETWORKS LIMITED collects, uses, shares and protects personal data on Grinbid and GrinDeal.",
};

// Turns the contact email and the deletion page into links.
function rich(text: string): ReactNode[] {
  const parts = text.split(/(contact@grinbid\.com|grinbid\.com\/delete-account)/g);
  return parts.map((part, i) => {
    if (part === "contact@grinbid.com") return <a key={i} href="mailto:contact@grinbid.com">{part}</a>;
    if (part === "grinbid.com/delete-account") return <a key={i} href="/delete-account">{part}</a>;
    return part;
  });
}

function renderBlock(block: Block, key: number) {
  if ("p" in block) return <p key={key}>{rich(block.p)}</p>;
  if ("list" in block)
    return (
      <ul key={key}>
        {block.list.map((item, i) => (
          <li key={i}>{rich(item)}</li>
        ))}
      </ul>
    );
  return (
    <ul key={key}>
      {block.defs.map(([label, text], i) => (
        <li key={i}>
          <strong>{label}:</strong>{" "}{rich(text)}
        </li>
      ))}
    </ul>
  );
}

const sections: LegalSection[] = privacy.sections.map((s) => ({
  id: s.id,
  title: s.title,
  body: <>{s.blocks.map(renderBlock)}</>,
}));

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="10 December 2026"
      intro={
        <>
          <p className="text-sm font-semibold uppercase tracking-wider text-gb-faint">GRINBID DIGITAL NETWORKS LIMITED</p>
          <div className="rounded-2xl bg-gb-surface2 p-5">
            <p className="mb-3 font-semibold text-gb-text">Key takeaways</p>
            <ul>
              {privacy.intro.takeaways.map(([label, text]) => (
                <li key={label}>
                  <strong>{label}:</strong>{" "}{rich(text)}
                </li>
              ))}
            </ul>
          </div>
          <p>{rich(privacy.intro.p)}</p>
        </>
      }
      sections={sections}
    />
  );
}
