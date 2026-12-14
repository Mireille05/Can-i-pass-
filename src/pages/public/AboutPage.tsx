import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  CloudRain,
  Compass,
  Eye,
  GraduationCap,
  HeartPulse,
  Landmark,
  Map as MapIcon,
  Radio,
  Route,
  ShieldCheck,
  ShoppingBasket,
  Truck,
  Users,
} from 'lucide-react';
import { ROUTES } from '@/app/routes';
import rwandaLandscapeVisual from '@/assets/rwanda-feeder-landscape.svg';
import { Badge, ButtonLink, NoticeBanner } from '@/components';
import { useDocumentTitle } from '@/hooks';

const PLATFORM_OBJECTIVES = [
  {
    icon: AlertTriangle,
    text: 'Let road users report problems they find on the road.',
  },
  {
    icon: ShieldCheck,
    text: 'Let operators review each report before it is marked as verified.',
  },
  {
    icon: MapIcon,
    text: 'Show the latest recorded condition of each road on a map.',
  },
  {
    icon: Truck,
    text: 'Show which types of vehicle can use a road.',
  },
  {
    icon: Bell,
    text: 'Alert travellers when road conditions change (planned).',
  },
  {
    icon: Compass,
    text: 'Help operators find damaged roads and, later, the communities they affect (planned).',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Report',
    tag: 'From road users',
    tagTone: 'amber' as const,
    icon: Camera,
    accentClass: 'border-t-[#e7a35b]',
    description:
      'A road user reports the location, the problem and the affected vehicles, and can add a photo.',
  },
  {
    step: '02',
    title: 'Verify',
    tag: 'By an operator',
    tagTone: 'charcoal' as const,
    icon: ClipboardCheck,
    accentClass: 'border-t-[#303a36] dark:border-t-[#6f8a77]',
    description:
      'An operator reviews the report, corrects the road condition if needed, and verifies or dismisses it.',
  },
  {
    step: '03',
    title: 'Inform',
    tag: 'Road status',
    tagTone: 'brand' as const,
    icon: Radio,
    accentClass: 'border-t-[#245b50] dark:border-t-[#2e7667]',
    description:
      'The road condition and the vehicles that can pass are updated in the Traveller Portal.',
  },
  {
    step: '04',
    title: 'Respond',
    tag: 'Travel decision',
    tagTone: 'terracotta' as const,
    icon: Route,
    accentClass: 'border-t-[#c76d50]',
    description:
      'Travellers can decide whether to make the journey, and operators can see which roads need attention.',
  },
] as const;

const TRAVELLER_NEEDS = [
  'Explore feeder-road conditions',
  'Check passability before travelling',
  'See which vehicles can pass',
  'Get road-condition alerts (planned)',
  'Report road problems',
] as const;

const OPERATOR_RESPONSIBILITIES = [
  'Reviewing submitted reports',
  'Verifying reported road conditions',
  'Updating road conditions',
  'Dismissing invalid or duplicate reports',
  'Monitoring damaged roads on the map',
] as const;

const EXPECTED_OUTCOMES = [
  {
    number: '01',
    title: 'Better-informed journeys',
    icon: Compass,
    description:
      'Help travellers check the road and choose a suitable vehicle before they leave.',
  },
  {
    number: '02',
    title: 'Road problems easier to see',
    icon: Eye,
    description:
      'Show reported problems together on one map so they are easier to find and follow.',
  },
  {
    number: '03',
    title: 'Clearer review of reports',
    icon: CheckCircle2,
    description:
      'Give every report a review status, and keep the original report when an operator changes the condition.',
  },
  {
    number: '04',
    title: 'Awareness of community access',
    icon: Users,
    description:
      'Draw attention to road problems that may cut communities off from essential services.',
  },
] as const;

/**
 * About page (/about).
 */
export function AboutPage() {
  useDocumentTitle('About — Can I Pass?');

  return (
    <article className="space-y-12 pb-4 sm:space-y-14">
      {/* The problem */}
      <section
        aria-labelledby="about-intro-heading"
        className="overflow-hidden rounded-[6px] border border-[#c7d2ca] bg-white shadow-[var(--shadow-xs)] dark:border-[#374a42] dark:bg-[#18221e]"
      >
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">About Can I Pass?</Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#55635d] dark:text-[#9eb3a5]">
                <CloudRain className="h-3.5 w-3.5 text-[#c76d50]" aria-hidden="true" />
                Rwanda Rural Feeder Roads
              </span>
            </div>

            <h1
              id="about-intro-heading"
              className="font-display text-3xl font-bold leading-[1.12] text-[#1f2623] sm:text-4xl lg:text-[2.75rem] dark:text-[#f2efe7]"
            >
              Feeder roads keep rural communities connected.
            </h1>

            <p className="text-base font-medium leading-relaxed text-[#303a36] sm:text-lg dark:text-[#d5dfd8]">
              People use them to reach schools, health centres and markets. When a road is
              damaged, it can be hard to know whether it can still be used.
            </p>

            <p className="border-l-2 border-[#e7a35b] pl-4 text-sm leading-relaxed text-[#55635d] dark:text-[#9eb3a5]">
              Rwanda is hilly, and heavy rain can cause erosion, flooding, landslides and
              damaged culverts. These can quickly make a feeder road unsafe for motorcycles,
              cars or trucks.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ButtonLink
                to={ROUTES.public.map}
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Roads
              </ButtonLink>
              <ButtonLink
                to={ROUTES.public.report}
                variant="accent"
                size="md"
                leftIcon={<AlertTriangle className="h-4 w-4" />}
              >
                Report a Road Issue
              </ButtonLink>
            </div>
          </div>

          <figure className="space-y-2.5 lg:col-span-6">
            <div className="overflow-hidden rounded-[6px] border border-[#c7d2ca] bg-[#f5f1e8] dark:border-[#374a42]">
              <img
                src={rwandaLandscapeVisual}
                alt="Illustration of Rwanda's terraced green hills, a winding laterite feeder road crossing a valley stream, and rural community waypoints"
                className="h-auto w-full object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 text-xs text-[#55635d] dark:text-[#9eb3a5]">
              <span>
                Illustration of terraced hills, a feeder road and a stream crossing
              </span>
              <span className="shrink-0 font-mono text-[11px]">Rwanda Context</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Purpose */}
      <section
        aria-labelledby="about-purpose-heading"
        className="grid gap-8 border-t border-[#c7d2ca] pt-10 lg:grid-cols-12 lg:gap-12 dark:border-[#2a3933]"
      >
        <div className="space-y-3 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#245b50] dark:text-[#66c4af]">
            Our Purpose
          </p>
          <h2
            id="about-purpose-heading"
            className="font-display text-2xl font-bold leading-tight text-[#1f2623] sm:text-3xl dark:text-[#f2efe7]"
          >
            Know before you go.
          </h2>
          <p className="text-sm leading-relaxed text-[#303a36] sm:text-base dark:text-[#d5dfd8]">
            Can I Pass? aims to show the condition of feeder roads and which vehicles can
            use them, so people do not have to guess after heavy rain or road damage.
          </p>
          <p className="text-xs leading-relaxed text-[#55635d] dark:text-[#9eb3a5]">
            This is a final-year Software Engineering project. The current version covers
            reporting, reviewing reports and showing which vehicles can pass. It does not
            cover the whole country and is not an official government system.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[6px] border border-[#c7d2ca] bg-white dark:border-[#374a42] dark:bg-[#18221e]">
            <div className="border-b border-[#e2e6e0] bg-[#faf8f3] px-5 py-3 dark:border-[#2a3933] dark:bg-[#1f2b26]">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
                What the system aims to do
              </h3>
            </div>
            <ul className="divide-y divide-[#e2e6e0] dark:divide-[#2a3933]">
              {PLATFORM_OBJECTIVES.map((objective) => {
                const Icon = objective.icon;
                return (
                  <li
                    key={objective.text}
                    className="flex items-start gap-3.5 px-5 py-3.5"
                  >
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-[#edf4f2] text-[#245b50] dark:bg-[#1a3730] dark:text-[#66c4af]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-[#1f2623] dark:text-[#f2efe7]">
                      {objective.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        aria-labelledby="about-workflow-heading"
        className="space-y-6 border-t border-[#c7d2ca] pt-10 dark:border-[#2a3933]"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#245b50] dark:text-[#66c4af]">
            How It Works
          </p>
          <h2
            id="about-workflow-heading"
            className="font-display text-2xl font-bold leading-tight text-[#1f2623] sm:text-3xl dark:text-[#f2efe7]"
          >
            From a road report to a travel decision
          </h2>
          <p className="text-sm text-[#55635d] dark:text-[#9eb3a5]">
            A report only changes the condition of a road after an operator has verified it.
          </p>
        </div>

        <ol className="grid gap-4 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className={`relative flex flex-col justify-between rounded-[6px] border border-[#c7d2ca] border-t-4 ${item.accentClass} bg-white p-5 dark:border-[#374a42] dark:bg-[#18221e]`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
                      STEP {item.step}
                    </span>
                    <Badge tone={item.tagTone}>{item.tag}</Badge>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#c7d2ca] bg-[#faf8f3] text-[#1f2623] dark:border-[#374a42] dark:bg-[#1f2b26] dark:text-[#f2efe7]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#303a36] dark:text-[#d5dfd8]">
                    {item.description}
                  </p>
                </div>

                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div
                    className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#55635d] lg:justify-end dark:text-[#9eb3a5]"
                    aria-hidden="true"
                  >
                    <span>Next: {WORKFLOW_STEPS[idx + 1]?.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#245b50] dark:text-[#66c4af]" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <div className="grid gap-4 rounded-[6px] border border-[#a9bdae] bg-[#faf8f3] p-5 md:grid-cols-2 dark:border-[#374a42] dark:bg-[#18221e]">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#e7a35b] bg-[#fdf4ea] text-[#7a4812] dark:border-[#7d531b] dark:bg-[#31220d] dark:text-[#f7c779]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7a4812] dark:text-[#f7c779]">
                Reports From Road Users
              </p>
              <p className="text-xs leading-relaxed text-[#303a36] dark:text-[#d5dfd8]">
                Reports sent by travellers are marked as awaiting review until an operator
                checks them.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-[#e2e6e0] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5 dark:border-[#2a3933]">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#86efac] bg-[#ecfdf3] text-[#14532d] dark:border-[#296b46] dark:bg-[#122d1e] dark:text-[#8ce0ae]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#14532d] dark:text-[#8ce0ae]">
                Verified Road Conditions
              </p>
              <p className="text-xs leading-relaxed text-[#303a36] dark:text-[#d5dfd8]">
                When an operator verifies a report, the road condition and the status of
                each vehicle type are updated to match.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section
        aria-labelledby="about-serves-heading"
        className="space-y-8 border-t border-[#c7d2ca] pt-10 dark:border-[#2a3933]"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#245b50] dark:text-[#66c4af]">
            Who It Is For
          </p>
          <h2
            id="about-serves-heading"
            className="font-display text-2xl font-bold leading-tight text-[#1f2623] sm:text-3xl dark:text-[#f2efe7]"
          >
            People who use the system and people who may benefit from it
          </h2>
          <p className="text-sm text-[#55635d] dark:text-[#9eb3a5]">
            Travellers and operators use the system directly. Rural communities and road
            authorities may benefit from it without using it themselves.
          </p>
        </div>

        {/* Users */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[#245b50] dark:bg-[#66c4af]"
              aria-hidden="true"
            />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#245b50] dark:text-[#66c4af]">
              Users
            </h3>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[6px] border border-[#c7d2ca] bg-white p-6 dark:border-[#374a42] dark:bg-[#18221e]">
              <div className="flex items-start justify-between gap-4 border-b border-[#e2e6e0] pb-4 dark:border-[#2a3933]">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold text-[#245b50] dark:text-[#66c4af]">
                    A &bull; TRAVELLER PORTAL
                  </span>
                  <h4 className="font-display text-xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
                    Travellers and Road Users
                  </h4>
                  <p className="text-xs text-[#55635d] dark:text-[#9eb3a5]">
                    Drivers, motorcycle riders, pedestrians &amp; local transporters
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-[#edf4f2] text-[#245b50] dark:bg-[#1a3730] dark:text-[#66c4af]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm text-[#303a36] dark:text-[#d5dfd8]">
                {TRAVELLER_NEEDS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#245b50] dark:bg-[#66c4af]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[6px] border border-[#303a36]/30 bg-[#faf8f3] p-6 dark:border-[#374a42] dark:bg-[#1f2b26]">
              <div className="flex items-start justify-between gap-4 border-b border-[#c7d2ca] pb-4 dark:border-[#2a3933]">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold text-[#c76d50] dark:text-[#e08b70]">
                    B &bull; OPERATIONS PORTAL
                  </span>
                  <h4 className="font-display text-xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
                    Operators and Verifiers
                  </h4>
                  <p className="text-xs text-[#55635d] dark:text-[#9eb3a5]">
                    Staff who review reports and monitor road conditions
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-[#303a36] text-[#e7a35b] dark:bg-[#111815]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm text-[#303a36] dark:text-[#d5dfd8]">
                {OPERATOR_RESPONSIBILITIES.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c76d50] dark:bg-[#e08b70]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Others who may benefit */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#e7a35b]" aria-hidden="true" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
              Others Who May Benefit
            </h3>
          </div>

          <div className="divide-y divide-[#c7d2ca] rounded-[6px] border border-[#c7d2ca] bg-white lg:grid lg:grid-cols-2 lg:divide-y-0 lg:divide-x dark:divide-[#2a3933] dark:border-[#374a42] dark:bg-[#18221e]">
            <div className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold text-[#7a4812] dark:text-[#e7a35b]">
                    C &bull; COMMUNITY ACCESS
                  </span>
                  <h4 className="font-display text-xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
                    Rural Communities
                  </h4>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#fdf4ea] text-[#c2781a] dark:bg-[#31220d] dark:text-[#e7a35b]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#303a36] dark:text-[#d5dfd8]">
                Communities that depend on feeder roads to reach schools, health centres,
                markets and other services.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] px-2.5 py-1 text-xs font-medium text-[#303a36] dark:border-[#2a3933] dark:bg-[#1f2b26] dark:text-[#d5dfd8]">
                  <GraduationCap
                    className="h-3.5 w-3.5 text-[#245b50] dark:text-[#66c4af]"
                    aria-hidden="true"
                  />
                  Schools
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] px-2.5 py-1 text-xs font-medium text-[#303a36] dark:border-[#2a3933] dark:bg-[#1f2b26] dark:text-[#d5dfd8]">
                  <HeartPulse className="h-3.5 w-3.5 text-[#c76d50]" aria-hidden="true" />
                  Health Centres
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] px-2.5 py-1 text-xs font-medium text-[#303a36] dark:border-[#2a3933] dark:bg-[#1f2b26] dark:text-[#d5dfd8]">
                  <ShoppingBasket
                    className="h-3.5 w-3.5 text-[#c2781a] dark:text-[#e7a35b]"
                    aria-hidden="true"
                  />
                  Local Markets
                </span>
              </div>
            </div>

            <div className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold text-[#55635d] dark:text-[#9eb3a5]">
                    D &bull; PLANNING &amp; OVERSIGHT
                  </span>
                  <h4 className="font-display text-xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
                    Transport and Road Authorities
                  </h4>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#f1f5f9] text-[#303a36] dark:bg-[#1f2b26] dark:text-[#d5dfd8]">
                  <Landmark className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#303a36] dark:text-[#d5dfd8]">
                Organisations that could use information about road conditions and reported
                incidents when planning maintenance.
              </p>

              <p className="text-xs text-[#55635d] dark:text-[#9eb3a5]">
                No authority uses the system at present. It is a student prototype.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expected impact */}
      <section
        aria-labelledby="about-impact-heading"
        className="space-y-6 border-t border-[#c7d2ca] pt-10 dark:border-[#2a3933]"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#245b50] dark:text-[#66c4af]">
            Expected Impact
          </p>
          <h2
            id="about-impact-heading"
            className="font-display text-2xl font-bold leading-tight text-[#1f2623] sm:text-3xl dark:text-[#f2efe7]"
          >
            What the project hopes to improve
          </h2>
          <p className="text-sm text-[#55635d] dark:text-[#9eb3a5]">
            These are goals, not measured results. They can only be tested once the system
            is used with real reports.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPECTED_OUTCOMES.map((outcome) => {
            const Icon = outcome.icon;
            return (
              <div
                key={outcome.number}
                className="space-y-3 border-l-2 border-[#a9bdae] pl-4 dark:border-[#374a42]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#245b50] dark:text-[#66c4af]">
                    {outcome.number}
                  </span>
                  <Icon
                    className="h-4 w-4 text-[#245b50] dark:text-[#66c4af]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-[#1f2623] dark:text-[#f2efe7]">
                  {outcome.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#303a36] dark:text-[#d5dfd8]">
                  {outcome.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing section */}
      <section
        aria-labelledby="about-closing-heading"
        className="rounded-[6px] border border-[#252d2a] bg-[#303a36] p-6 text-white sm:p-8 lg:p-10 dark:border-[#374a42] dark:bg-[#1a2520]"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2
              id="about-closing-heading"
              className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl"
            >
              Check the road before you travel.
            </h2>
            <p className="text-sm leading-relaxed text-[#d5dfd8] sm:text-base">
              See the sample roads on the map, or try reporting a road problem.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <ButtonLink
              to={ROUTES.public.map}
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="border-[#a9bdae]/40"
            >
              Explore Roads
            </ButtonLink>
            <ButtonLink
              to={ROUTES.public.report}
              variant="accent"
              size="lg"
              leftIcon={<AlertTriangle className="h-4 w-4" />}
            >
              Report a Road Issue
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Project status */}
      <NoticeBanner tone="neutral" title="Project Status">
        Can I Pass? is a prototype that uses sample roads and reports. It is not connected
        to live road data, and it has not been adopted by RTDA or any other government
        agency.
      </NoticeBanner>
    </article>
  );
}
