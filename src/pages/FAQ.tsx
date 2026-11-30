import { Plus } from "lucide-react";
import { MarketingShell } from "../components/MarketingShell";
import { Reveal } from "../components/Reveal";

const GROUPS: { title: string; items: [string, string][] }[] = [
  {
    title: "Using it",
    items: [
      [
        "Do I need an account?",
        "No. There is no sign-up. Open the app, scan a pack and the list is saved on this device only.",
      ],
      [
        "Does it work without internet?",
        "Yes. The medicine data and the app are stored locally. Only the nearby-pharmacy map needs a connection.",
      ],
      [
        "What if my medicine is not in the list?",
        "The app says it does not know the medicine and asks you to check the pack or ask a pharmacist. It does not guess.",
      ],
      [
        "Can I keep lists for my parents separately?",
        "Yes. Each person gets their own list, so duplicates and interactions are checked per person.",
      ],
    ],
  },
  {
    title: "Safety",
    items: [
      [
        "Can I use it instead of a doctor?",
        "No. Medigyo reads what is on the pack and what the interaction data says. Diagnosis and treatment belong to a clinician.",
      ],
      [
        "Will it tell me how many tablets to take?",
        "Never. It shows the strength printed on the pack, but it does not recommend a dose or frequency.",
      ],
      [
        "Does a green note mean the combination is safe?",
        "No. The app never says safe. A low-severity note still means you should confirm with a pharmacist.",
      ],
      [
        "Can it detect fake medicine?",
        "No. It cannot confirm whether a medicine is genuine. Treat packaging checks as a separate task.",
      ],
    ],
  },
  {
    title: "Privacy",
    items: [
      [
        "Where is my medicine list stored?",
        "In the browser or installed app on this device. It is not uploaded to a server.",
      ],
      [
        "Do you track which medicines I scan?",
        "No. There is no analytics on medicine names or lists.",
      ],
      [
        "How do I delete everything?",
        "Open Settings and choose to clear data. Uninstalling the app also removes it.",
      ],
    ],
  },
];

export default function FAQ() {
  return (
    <MarketingShell
      eyebrow="Questions"
      title={
        <>
          Honest answers,
          <br />
          <span className="accent-line font-extrabold text-brand-deep">
            including the limits.
          </span>
        </>
      }
      sub="If a question is not here, the answer is probably “ask a pharmacist” — and that is fine."
    >
      <div className="space-y-12">
        {GROUPS.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 60}>
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">{group.title}</h2>
            <div className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
              {group.items.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                    <span className="font-display text-base font-bold tracking-tight sm:text-lg">{q}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 transition group-open:rotate-45 group-open:border-brand-deep group-open:text-brand-deep">
                      <Plus size={15} />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/65">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </MarketingShell>
  );
}
