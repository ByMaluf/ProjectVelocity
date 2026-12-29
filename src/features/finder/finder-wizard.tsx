"use client";

import { ArrowLeft } from "lucide-react";
import { AnimatePresence, m, type Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MORPH, SharedPhoto } from "@/components/motion/page-transition";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { BikeSummary } from "@/lib/summary";
import { prioritiesFor, recommend, type Answers } from "./recommend";

type Key = keyof Answers;

const LABELS: { [K in Key]: Record<Answers[K], { label: string; hint: string }> } = {
  terrain: {
    road: { label: "Road", hint: "Smooth tarmac, longer distances" },
    trail: { label: "Trail", hint: "Rock, root and changing ground" },
    city: { label: "City", hint: "Streets, commutes and errands" },
  },
  energy: {
    human: { label: "My own", hint: "No motor" },
    assist: { label: "Assisted", hint: "A motor that helps as I pedal" },
  },
  priority: {
    speed: { label: "Speed", hint: "Low position, direct response" },
    control: { label: "Control", hint: "Grip, braking and stability" },
    daily: { label: "Daily ease", hint: "Simple, comfortable, ready" },
    assist: { label: "Assistance", hint: "Help over distance and hills" },
  },
};

const STEPS: { key: Key; question: string }[] = [
  { key: "terrain", question: "Where do you ride most?" },
  { key: "energy", question: "Whose energy?" },
  { key: "priority", question: "What matters first?" },
];

/** Steps move along the direction of travel: forward to the left, back to the right. */
const STEP_MOTION: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 48 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45 } },
  leave: (direction: number) => ({ opacity: 0, x: direction * -32, transition: { duration: 0.16 } }),
};

export function FinderWizard({ bikes }: { bikes: BikeSummary[] }) {
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [started, setStarted] = useState(false);

  const goTo = (next: number) => {
    setStarted(true);
    setDirection(next > step ? 1 : -1);
    setStep(next);
    window.scrollTo({ top: 0 });
  };
  const answer = (key: Key, value: string) => {
    // Changing the energy source can invalidate a previous priority.
    setAnswers((previous) => ({ ...previous, [key]: value, ...(key === "energy" && { priority: undefined }) }) as Partial<Answers>);
    goTo(step + 1);
  };

  const current = STEPS[step];
  const complete = answers.terrain && answers.energy && answers.priority ? (answers as Answers) : null;

  return (
    <div className="shell flex min-h-[88svh] flex-col pt-[calc(var(--header)+clamp(2rem,5vw,4rem))] pb-(--section)">
      <div aria-hidden className="mb-8 grid grid-cols-3 gap-2 lg:mb-12">
        {STEPS.map(({ key }, index) => (
          <span key={key} className="h-0.5 overflow-hidden bg-line-strong">
            <span className={cn("block h-full bg-lime transition-transform duration-600 ease-velocity origin-left", index < step ? "scale-x-100" : index === step ? "scale-x-[0.12]" : "scale-x-0")} />
          </span>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <m.div key={step} custom={direction} variants={STEP_MOTION} initial="enter" animate="center" exit="leave" className="flex-1">
          {current ? (
            <Question
              takeFocus={started}
              step={step}
              question={current.question}
              options={optionsFor(current.key, answers)}
              selected={answers[current.key]}
              onAnswer={(value) => answer(current.key, value)}
              onBack={step > 0 ? () => goTo(step - 1) : undefined}
            />
          ) : complete ? (
            <Result
              takeFocus={started}
              bikes={bikes}
              answers={complete}
              onBack={() => goTo(STEPS.length - 1)}
              onRestart={() => {
                setAnswers({});
                goTo(0);
              }}
            />
          ) : null}
        </m.div>
      </AnimatePresence>
    </div>
  );
}

interface Option {
  value: string;
  label: string;
  hint: string;
}

function optionsFor(key: Key, answers: Partial<Answers>): Option[] {
  const labels: Record<string, { label: string; hint: string }> = LABELS[key];
  const values: string[] = key === "priority" ? prioritiesFor(answers.energy) : Object.keys(labels);
  return values.flatMap((value) => {
    const text = labels[value];
    return text ? [{ value, ...text }] : [];
  });
}

interface QuestionProps {
  takeFocus: boolean;
  step: number;
  question: string;
  options: Option[];
  selected?: string;
  onAnswer: (value: string) => void;
  onBack?: () => void;
}

function Question({ takeFocus, step, question, options, selected, onAnswer, onBack }: QuestionProps) {
  return (
    <>
      <div className="flex min-h-11 items-center gap-5 text-steel">
        {onBack && <BackButton onClick={onBack} />}
        <p>{`Question ${step + 1} of ${STEPS.length}`}</p>
      </div>
      <StepHeading takeFocus={takeFocus} className="display mt-3 text-heading">
        {question}
      </StepHeading>
      <ul className="mt-8 border-b border-line lg:mt-12">
        {options.map((option) => (
          <li key={option.value} className="border-t border-line">
            <button
              type="button"
              aria-pressed={selected === option.value}
              onClick={() => onAnswer(option.value)}
              className="group relative flex w-full flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5 text-left aria-pressed:text-lime"
            >
              <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 ease-velocity group-focus-visible:scale-x-100 group-aria-pressed:scale-x-100 hoverable:group-hover:scale-x-100" />
              <span className="display text-display transition-transform duration-350 ease-velocity hoverable:group-hover:translate-x-4">{option.label}</span>
              <span className="w-full text-lead text-steel transition-colors duration-200 sm:w-auto hoverable:group-hover:text-white">{option.hint}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

interface ResultProps {
  takeFocus: boolean;
  bikes: BikeSummary[];
  answers: Answers;
  onBack: () => void;
  onRestart: () => void;
}

function Result({ takeFocus, bikes, answers, onBack, onRestart }: ResultProps) {
  const { slug, reasons } = recommend(answers);
  const bike = bikes.find((item) => item.slug === slug);
  if (!bike) return null;

  return (
    <>
      <div className="flex min-h-11 items-center text-steel">
        <BackButton onClick={onBack} />
      </div>
      <div className="page-grid mt-3 items-end gap-y-8">
        <div className="col-span-full lg:order-2 lg:col-span-8">
          <SharedPhoto name={`bike-${bike.slug}`}>
            <Image
              src={bike.images.front.src}
              alt={bike.images.front.alt}
              sizes="(min-width: 64rem) 64vw, 100vw"
              quality={82}
              placeholder="blur"
              loading="eager"
              className="aspect-[4/3] w-full animate-cut rounded-lg object-cover [animation-duration:900ms]"
            />
          </SharedPhoto>
        </div>
        <div className="col-span-full lg:col-span-4">
          <StepHeading takeFocus={takeFocus}>
            <span className="block text-steel">Your recommended model</span>
            <span className="display mt-2 block text-display">{bike.model}</span>
          </StepHeading>
          <ul className="mt-5 grid gap-3">
            {reasons.map((reason) => (
              <li key={reason} className="border-t border-line pt-3 text-white/85">
                {reason}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={`/bikes/${bike.slug}`} transitionTypes={MORPH}>
              Explore {bike.model}
            </ButtonLink>
            <Button variant="secondary" onClick={onRestart}>
              Start again
            </Button>
          </div>
          <p className="mt-6">
            <Link href="/bikes" className="link-line font-medium">
              Compare all bikes
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

/**
 * Each step replaces the last, so focus moves to the new heading. It happens on mount because
 * the heading only appears once the previous step has finished leaving.
 */
function StepHeading({ takeFocus, className, children }: { takeFocus: boolean; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (takeFocus) ref.current?.focus({ preventScroll: true });
  }, [takeFocus]);
  return (
    <h2 ref={ref} tabIndex={-1} className={cn("outline-none", className)}>
      {children}
    </h2>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 font-medium text-white">
      <ArrowLeft aria-hidden className="size-4.5" strokeWidth={1.75} />
      Back
    </button>
  );
}
