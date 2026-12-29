import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageIntro } from "@/components/ui/page-intro";
import { ClearCartButton } from "@/features/cart/clear-cart-button";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this demonstration site stores, and what it does not.",
  alternates: canonical("/privacy"),
};

const NOTES = [
  {
    title: "What is stored",
    body: "Your demo cart: which bikes you added and how many. It is kept in this browser’s local storage and is not sent anywhere.",
  },
  {
    title: "What is not collected",
    body: "No account, name, email, address or payment details. The site has no forms that ask for them and no analytics.",
  },
  {
    title: "What does not happen",
    body: "Completing the demo checkout creates no order and no charge. It only empties the demo cart.",
  },
];

export default function PrivacyPage() {
  return (
    <PageTransition>
      <PageIntro title="Privacy" lead="Velocity is a fictional portfolio project, so there is very little to say here." />
      <div className="shell pb-(--section)">
        <dl>
          {NOTES.map(({ title, body }) => (
            <div key={title} className="page-grid gap-y-3 border-t border-line py-8">
              <dt className="display col-span-full text-title lg:col-span-4">{title}</dt>
              <dd className="col-span-full max-w-[38rem] text-white/85 lg:col-span-8">{body}</dd>
            </div>
          ))}
        </dl>
        <div className="border-t border-line pt-8">
          <ClearCartButton />
        </div>
      </div>
    </PageTransition>
  );
}
