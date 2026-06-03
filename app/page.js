import React from "react";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  FileText,
  PhoneCall,
  Search,
  ClipboardCheck,
  Mail,
  CalendarDays,
  LogIn,
  Gift,
  MessageCircle,
  CircleDollarSign,
} from "lucide-react";

export default function SrikanthDenialIntelligencePage() {
  const ctaLink = "#book-call";
  const priceLink = "#pricing";

  const buttonShadow = {
    boxShadow:
      "rgba(255,255,255,0.5) 0px 0.5px 0px 0px inset, rgba(117,123,133,0.4) 0px 9px 14px -5px inset, rgb(44,57,138) 0px 0px 0px 1.5px, rgba(0,0,0,0.14) 0px 4px 6px 0px",
  };

  const deliverables = [
    [
      Search,
      "Pattern Report",
      "Top denial reasons, payers, CPT codes, and estimated revenue at risk.",
    ],
    [
      FileText,
      "Appeal Letters",
      "Three ready-to-use appeal letters for the most common denial types.",
    ],
    [
      ClipboardCheck,
      "Clean Claim Checklist",
      "A prevention checklist built from your actual denial patterns.",
    ],
    [
      PhoneCall,
      "Strategy Call",
      "A 30-minute monthly walkthrough with clear next actions.",
    ],
  ];

  const pricing = [
    [
      "Starter",
      "$250",
      "For solo practices",
      [
        "Denial pattern report",
        "3 appeal letters",
        "Clean claim checklist",
        "Email Q&A support",
      ],
    ],
    [
      "Core",
      "$350",
      "Recommended",
      [
        "Everything in Starter",
        "30-min monthly strategy call",
        "Priority email response",
        "Payer-specific action plan",
      ],
      true,
    ],
    [
      "Growth",
      "$600",
      "For small groups",
      [
        "Everything in Core",
        "Payer escalation support",
        "Staff training call",
        "Quarterly trend analysis",
      ],
    ],
  ];

  const systems = [
    "Athena",
    "Tebra",
    "Kareo",
    "AdvancedMD",
    "eClinicalWorks",
    "DrChrono",
    "Practice Fusion",
  ];

  const socialLinks = [
    {
      label: "Instagram",
      href: "#",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <path d="M17.5 6.5h.01" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "#",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      label: "Facebook",
      href: "#",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      label: "Twitter",
      href: "#",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5 0-.28-.03-.56-.08-.83A7.72 7.72 0 0 0 23 3z" />
        </svg>
      ),
    },
  ];

  return (
    <main
      className="min-h-screen bg-[#ffffff] text-[#2C398A] selection:bg-[#2C398A] selection:text-white"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'DM Sans', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* NAV */}
      <header className="mx-auto flex max-w-[1320px] items-center justify-center sm:justify-between px-5 py-5 sm:px-0 sm:py-6  ">
        <a href="#" className="text-[24px] font-bold sm:text-[28px]">
          srikanth<span className="text-[#a1a1aa]">rcm</span>
        </a>

        <nav className="hidden items-center gap-9 text-[14px] font-medium text-[#18181b] lg:flex">
          <a href="#service" className="inline-flex items-center gap-1">
            Service{" "}
          </a>
          <a href="#pricing">Pricing</a>
          <a href="#process" className="inline-flex items-center gap-1">
            How it works{" "}
          </a>
          <a href="#faq">FAQ</a>
          <a href="#book-call">Free check</a>
        </nav>

        <div className="hidden items-center gap-7 lg:flex">
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#18181b]"
          >
            <LogIn className="h-4 w-4" /> Email
          </a>
          <a
            href={ctaLink}
            className="rounded-[18px] bg-[#2C398A] px-6 py-4 text-[14px] font-semibold text-white"
            style={buttonShadow}
          >
            Book denial check
          </a>
        </div>
      </header>

      {/* ANNOUNCEMENT */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-0">
        <div className="relative overflow-hidden rounded-[20px] bg-[#f4f4f5] px-5 py-2  sm:px-8">
          <div className="absolute left-0 top-0 h-full w-[230px] bg-[radial-gradient(circle_at_20%_40%,#d4d4d8,transparent_55%)] opacity-80" />
          <div className="absolute right-0 top-0 h-full w-[230px] bg-[radial-gradient(circle_at_80%_40%,#d4d4d8,transparent_55%)] opacity-80" />
          <div className="relative flex flex-col items-center justify-between gap-3 text-center text-[15px] font-medium text-[#3f3f46] sm:flex-row sm:gap-5 sm:text-[16px]">
            <span>
              {" "}
              🔥 Free 15-minute denial check for small medical practices
            </span>
            <a
              href={ctaLink}
              className="ml-4 hidden rounded-[18px] bg-white px-6 py-3 text-[14px] text-[#18181b] md:inline-flex"
            >
              See what claims are leaking <Gift className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* HERO */}
      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-10 sm:px-0 md:gap-16 md:py-20 lg:grid-cols-[1.12fr_.88fr]  lg:pt-20">
        <div>
          <div className="mb-8 flex items-center justify-center sm:justify-start gap-2">
            <span className="rounded-[14px] border border-[#ececee] bg-white px-4 py-2 text-[12px] font-medium text-[#52525b]">
              Small US practices
            </span>
            <span className="rounded-[14px] border border-[#ececee] bg-white px-4 py-2 text-[12px] font-medium text-[#52525b]">
              Existing billing team friendly
            </span>
          </div>

          <h1 className="max-w-[860px] text-[34px] text-center sm:text-left font-semibold leading-[1.12] text-[#2C398A] sm:text-[44px] sm:leading-[1.08] md:text-[60px]">
            Denied claims are quietly draining your practice revenue.
          </h1>

          <div className="mt-10 flex  gap-8 sm:mt-30 sm:flex-row sm:items-end sm:gap-14 ">
            <div className="flex flex-col items-center gap-2 sm:items-start">
              <p className="text-[28px] sm:text-[34px] font-semibold leading-none">
                4
              </p>
              <p className="mt-2 max-w-[160px] text-[14px] leading-[1.45] text-[#71717a] text-center sm:text-left">
                monthly deliverables in one intelligence plan
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 sm:items-start">
              <p className="text-[28px] sm:text-[34px] font-semibold leading-none">
                5 days
              </p>
              <p className="mt-2 max-w-[200px] text-[14px] leading-[1.45] text-[#71717a] text-center sm:text-left">
                target turnaround after receiving your denial export
              </p>
            </div>
          </div>
        </div>

        <div className="pt-0 lg:pt-20">
          <p className="max-w-[520px] text-[16px] font-normal leading-[1.6] text-[#52525b] sm:text-[20px] text-center sm:text-left">
            Srikanth reviews your denial data every month, finds the payer and
            code patterns costing you money, writes appeal letters, and gives
            your billing team a clear action plan.
          </p>

          <div className="mt-10 flex max-w-[520px] flex-col gap-2     p-2   sm:flex-row sm:items-center sm:gap-10  ">
            <a
              href={ctaLink}
              className="inline-flex justify-center rounded-[20px] border border-[#2C398A] px-7 py-3 text-[15px] font-medium text-[#2C398A]"
              
            >
              Book denial check
            </a>
            <a
              href={priceLink}
              className="inline-flex justify-center rounded-[20px] bg-[#2C398A] px-7 py-3 text-[15px] font-medium text-white"
              style={buttonShadow}
            >
              Get Started Now
            </a>
          </div>

          <div className="mt-10 sm:mt-24 flex flex-wrap items-center justify-center sm:justify-start gap-5 opacity-50  sm:gap-8">
            {systems.slice(0, 5).map((item) => (
              <span
                key={item}
                className="text-[16px] font-semibold text-[#71717a]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTLENECKS / PROBLEM */}
      <section
        id="problem"
        className="bg-[#f4f4f5] px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[.95fr_1.05fr]">
          <div>
            <h2 className="mx-auto max-w-[560px] text-[32px] text-center sm:text-left font-semibold leading-[1.16] sm:mx-0 sm:text-[40px] sm:leading-[1.14] md:text-[50px]">
              We find the denial patterns that keep revenue stuck
            </h2>

            <div className="mt-10 max-w-[520px] rounded-[28px] bg-white p-6 text-center sm:mt-16 sm:rounded-[36px] sm:p-8 sm:text-left">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#2C398A] text-white sm:h-16 sm:w-16">
                  <CircleDollarSign className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-[18px] font-semibold leading-[1.35] sm:text-[20px] sm:leading-[1.3]">
                    Your denial data already knows where the money is leaking.
                  </p>
                  <p className="mt-1 text-[15px] text-[#71717a]">
                    The problem is that most teams never get time to read it
                    deeply.
                  </p>
                </div>
              </div>
              <p className="mt-6 text-[16px] leading-[1.65] text-[#52525b] sm:mt-8   sm:leading-[1.6]">
                Claims get denied, staff gets busy, appeals get delayed, and the
                same payer issue quietly comes back next month.
              </p>
            </div>
          </div>

          <div className="relative min-h-0 lg:min-h-[560px]">
            <div className="rounded-[28px] bg-[#2C398A] p-6 text-white sm:rounded-[36px] sm:p-10">
              {[
                ["Stop", "chasing denials one by one"],
                ["No more", "appeals starting from scratch"],
                ["Find", "payer and CPT patterns faster"],
                ["See", "which issues are worth fixing first"],
                ["Prevent", "repeat claim errors next month"],
                ["Support", "your existing billing team"],
              ].map(([soft, bold]) => (
                <div
                  key={bold}
                  className="flex items-start gap-4 border-b border-white/10 py-5 last:border-b-0 sm:items-center sm:gap-5 "
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#2C398A]">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                  <p className="text-[16px] leading-[1.45] text-[#a1a1aa] sm:text-[20px] sm:leading-[1.35]">
                    {soft}{" "}
                    <span className="font-semibold text-white">{bold}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-[1320px] flex-col items-center gap-8 text-center sm:mt-16 md:flex-row md:flex-wrap md:items-start md:gap-10 md:text-left lg:flex-nowrap lg:gap-40">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-start sm:gap-4">
            <p className="text-[30px] font-semibold leading-none sm:text-[40px]">
              Less
            </p>
            <p className="  text-[15px]  sm:text-[16px] leading-[1.45] text-[#71717a]">
              guessing around why claims were denied
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-start sm:gap-4">
            <p className="text-[30px] font-semibold leading-none sm:text-[40px]">
              More
            </p>
            <p className="  text-[15px] sm:text-[16px] leading-[1.45] text-[#71717a]">
              clear monthly action for your billing team
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-start sm:gap-4">
            <p className="text-[30px] font-semibold leading-none sm:text-[40px]">
              Faster
            </p>
            <p className="  text-[15px] sm:text-[16px] leading-[1.45] text-[#71717a]">
              identification of the repeat payer patterns to fix
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE */}
      <section
        id="service"
        className="mx-auto max-w-[1320px] px-5 py-16 sm:px-0 sm:py-28"
      >
        <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div className="text-center sm:text-left">
            <p className="text-[16px] text-[#71717a]">
              What Srikanth does each month
            </p>
            <h2 className="mt-4   text-[32px] font-semibold leading-[1.16] sm:text-[42px] sm:leading-[1.14] md:text-[50px]">
              A focused denial intelligence layer, not another billing company.
            </h2>
          </div>

          <div className="grid gap-4">
            {deliverables.map(([Icon, title, text], index) => (
              <div
                key={title}
                className="grid items-start gap-5 rounded-[28px] bg-[#f4f4f5] p-8 sm:rounded-[36px] md:grid-cols-[56px_1fr] md:items-center md:gap-4  "
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-semibold text-[#a1a1aa]">
                      0{index + 1}
                    </span>
                    <h3 className="text-[18px] font-semibold leading-[1.3]   sm:leading-[1.25]">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[670px] text-[16px] leading-[1.55] text-[#71717a]">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFFERENCE */}
      <section className="mx-auto max-w-[1320px] px-5 pb-16 sm:px-0 sm:pb-28">
        <div className="rounded-[30px] bg-[#2C398A] p-6 text-white sm:rounded-[48px] sm:p-8 md:p-14">
          <div className="grid gap-4  md:gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <h2 className="text-[28px]  text-center md:text-left font-semibold leading-[1.16] sm:text-[42px] sm:leading-[1.14] md:text-[48px]">
              Not software. Not full outsourcing.{" "}
              <span className="text-[#a1a1aa]">A second expert eye.</span>
            </h2>
            <div className="grid gap-0">
              {[
                [
                  "Billing software",
                  "shows what was denied",
                  "Srikanth explains what it means",
                ],
                [
                  "Billing companies",
                  "work the claims",
                  "Srikanth finds the repeat pattern",
                ],
                [
                  "AI tools",
                  "draft generic outputs",
                  "Srikanth adds billing judgment",
                ],
                [
                  "In-house teams",
                  "stay overloaded",
                  "Srikanth gives monthly clarity",
                ],
              ].map(([a, b, c]) => (
                <div
                  key={a}
                  className="grid gap-2 border-b border-white/10 py-5 md:grid-cols-[180px_1fr] md:gap-3"
                >
                  <p className="font-semibold text-white">{a}</p>
                  <p className="text-[#a1a1aa]">
                    {b}; <span className="font-semibold text-white">{c}</span>.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section
        id="process"
        className="bg-[#f4f4f5] px-5 py-16 sm:px-0 sm:py-28"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-16 grid gap-8 lg:grid-cols-[.8fr_1.2fr] text-center sm:text-left">
            <h2 className="text-[32px] font-semibold leading-[1.16] sm:text-[42px] sm:leading-[1.14] md:text-[50px]">
              From export to action plan
            </h2>
            <p className="max-w-[620px] text-[17px] leading-[1.65] text-[#52525b] sm:text-[19px] sm:leading-[1.6]">
              The practice sends a denial export. Srikanth turns it into a
              monthly report, appeal support, and prevention guidance.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-4">
            {[
              [
                "01",
                "Book the free check",
                "Discuss payers, denial codes, and current process.",
              ],
              [
                "02",
                "Send denial data",
                "ERA/835, denial report, or remittance summary.",
              ],
              [
                "03",
                "Receive the pack",
                "Report, letters, checklist, and next actions.",
              ],
              [
                "04",
                "Review the plan",
                "Use the strategy call to prioritize fixes.",
              ],
            ].map(([num, title, text]) => (
              <div
                key={num}
                className="rounded-[28px] bg-white p-6 sm:rounded-[36px] sm:p-7"
              >
                <p className="text-[24px] font-semibold text-[#a1a1aa]">
                  {num}
                </p>
                <h3 className="mt-8 text-[20px] font-semibold leading-[1.3]   sm:text-[22px] sm:leading-[1.25]">
                  {title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.55] text-[#71717a]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIT — softened copy */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-0 sm:py-28">
        <div className="grid gap-10 text-center sm:text-left lg:grid-cols-[.95fr_1.15fr] lg:gap-12">
          <div>
            <p className="text-[16px] text-[#71717a]">Best fit</p>
            <h2 className="mt-4 text-[30px] font-semibold leading-[1.16] sm:text-[42px] sm:leading-[1.14] md:text-[50px]">
              Built for small practices that need clarity, not complexity.
            </h2>
          </div>
          <div>
            <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
              {[
                "Solo physicians",
                "1–5 provider practices",
                "Primary care",
                "Internal medicine",
                "Urgent care",
                "Behavioral health",
                "Physical therapy",
                "In-house billers",
                "Practices using a billing company",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-[14px] bg-[#3f3f46] px-4 py-2 text-[13px] font-medium text-white"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 rounded-[28px] bg-[#f4f4f5] p-6 sm:mt-12 sm:rounded-[36px] sm:p-8">
              <h3 className="text-[22px] font-semibold leading-[1.3] sm:text-[26px] sm:leading-[1.25]">
                Where this is usually not the right fit
              </h3>
              <p className="mx-auto mt-4 max-w-[720px] text-[16px] leading-[1.65] text-[#52525b] sm:mx-0 sm:text-[17px]">
                This is not built for large hospital systems, full RCM
                outsourcing, or teams that cannot share a basic denial export.
                It works best when a practice already has billing operations and
                wants a sharper monthly read on what denials are really saying.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REPORT PREVIEW */}
      <section className="mx-auto max-w-[1320px] px-5 pb-16 sm:px-0 sm:pb-28">
        <div className="grid  gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center ">
          <div>
            <p className="text-[16px] text-[#71717a] text-center sm:text-left">
              What the monthly report makes clear
            </p>
            <h2 className="mt-4 max-w-[650px] text-[30px] text-center sm:text-left font-semibold leading-[1.16] sm:text-[42px] sm:leading-[1.14] md:text-[50px]">
              A practice should never have to guess where denials are coming
              from.
            </h2>
            <p className="mt-6 max-w-[560px] text-[16px] leading-[1.65] text-center sm:text-left text-[#52525b] sm:mt-8 sm:text-[18px]">
              The report turns raw denial exports into a simple business view:
              what got denied, who denied it, what it may cost, and what the
              team should do next.
            </p>
          </div>

          <div className="relative min-h-0 lg:min-h-[560px]">
            <div className="rounded-[30px] bg-[#f4f4f5] p-4 sm:rounded-[42px] sm:p-6 md:p-8">
              <div className="rounded-[26px] bg-white p-5 sm:rounded-[34px] sm:p-7">
                <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:gap-5">
                  <div>
                    <p className="text-[13px] font-medium text-[#71717a]">
                      Monthly Denial Intelligence Report
                    </p>
                    <h3 className="mt-2 text-[24px] font-semibold leading-[1.22] sm:text-[30px] sm:leading-[1.18]">
                      May denial snapshot
                    </h3>
                  </div>
                  <span className="rounded-[12px] hidden sm:block bg-[#2C398A] px-3 py-1.5 text-[12px] font-semibold text-white">
                    Sample
                  </span>
                </div>

                <div className="grid gap-3">
                  {[
                    [
                      "Top payer issue",
                      "Cigna denials increased around E/M visits",
                    ],
                    ["Most affected codes", "99213, 99214, 97110, 90837"],
                    [
                      "Likely root cause",
                      "Modifier, documentation, or payer policy mismatch",
                    ],
                    [
                      "Recommended action",
                      "Appeal high-value claims and update pre-submission checks",
                    ],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="grid gap-2 rounded-[20px] bg-[#f4f4f5] p-4 sm:rounded-[24px] sm:p-5 md:grid-cols-[170px_1fr]"
                    >
                      <p className="text-[13px] font-semibold text-[#71717a]">
                        {label}
                      </p>
                      <p className="text-[16px] font-semibold leading-[1.45] text-[#18181b]">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIRST MONTH EXPERIENCE */}
      <section className="bg-[#f4f4f5] px-5 py-16 pb-0 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-12 flex flex-col text-center sm:text-left gap-8 lg:mb-16 lg:flex-row lg:items-center lg:justify-center lg:gap-20">
            <div>
              <p className="text-[16px] text-[#71717a]">The first month</p>
              <h2 className="mt-4 max-w-[760px] text-[30px] font-semibold leading-[1.16] sm:text-[42px] sm:leading-[1.14] md:text-[50px]">
                The first report should feel like someone finally looked under
                the hood.
              </h2>
            </div>
            <p className="max-w-[570px] text-[16px] leading-[1.65] text-[#52525b] sm:text-[18px]">
              The first month sets the baseline. Srikanth reviews recent denial
              history, identifies the biggest repeat patterns, and gives the
              practice a realistic starting point for improvement.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              [
                "Baseline",
                "Understand current denial behavior instead of relying on scattered claim-by-claim follow-up.",
              ],
              [
                "Priority",
                "Separate noise from the issues that are actually costing time, revenue, and staff attention.",
              ],
              [
                "Action",
                "Leave with appeal letters, a checklist, and a short list of fixes your team can apply first.",
              ],
            ].map(([title, text], index) => (
              <div
                key={title}
                className={`${index === 1 ? "bg-[#2C398A] text-white" : "bg-white text-[#2C398A]"} rounded-[28px] p-6 sm:rounded-[36px] sm:p-8`}
              >
                <p
                  className={`${index === 1 ? "text-[#a1a1aa]" : "text-[#71717a]"} text-[20px] font-semibold`}
                >
                  0{index + 1}
                </p>
                <h3 className="mt-10 text-[26px] font-semibold leading-[1.22]  sm:text-[30px] sm:leading-[1.18]">
                  {title}
                </h3>
                <p
                  className={`${index === 1 ? "text-[#a1a1aa]" : "text-[#71717a]"} mt-5 text-[16px] leading-[1.6]`}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="bg-[#f4f4f5] px-5 py-16 sm:px-8 sm:pb-28 lg:px-12"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-16 flex flex-col justify-between text-center sm:text-left gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-[16px] text-[#71717a]">Pricing</p>
              <h2 className="mt-4 max-w-[760px] text-[30px] font-semibold leading-[1.16] sm:text-[42px] sm:leading-[1.14] md:text-[50px]">
                Simple monthly support. No heavy RCM contract.
              </h2>
            </div>
            <p className="max-w-[430px] text-[16px] leading-[1.65] text-[#71717a] sm:text-[18px] sm:leading-[1.55]">
              Core is the recommended plan for most small practices because it
              includes the monthly strategy call.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {pricing.map(([name, price, label, features, featured]) => (
              <div
                key={name}
                className={`${featured ? "bg-[#2C398A] text-white" : "bg-white text-[#2C398A]"} rounded-[28px] p-6 sm:rounded-[36px] sm:p-8`}
              >
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <h3 className="text-[28px] font-semibold leading-[1.2]">
                    {name}
                  </h3>
                  <span
                    className={`${featured ? "bg-[#ff5a00] text-white" : "bg-[#ececee] text-[#3f3f46]"} rounded-[12px] px-3 py-1.5 text-[12px] font-semibold`}
                  >
                    {label}
                  </span>
                </div>
                <div className="mt-10 flex items-end gap-2">
                  <p className="text-[38px] font-semibold leading-none sm:text-[56px]">
                    {price}
                  </p>
                  <p
                    className={`pb-2 text-[15px] ${featured ? "text-[#a1a1aa]" : "text-[#71717a]"}`}
                  >
                    /month
                  </p>
                </div>
                <div className="mt-10 space-y-4">
                  {features.map((feature) => (
                    <div key={feature} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                      <p
                        className={`${featured ? "text-[#ececee]" : "text-[#52525b]"} text-[15px] leading-[1.5]`}
                      >
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
                <a
                  href={ctaLink}
                  className={`${featured ? "bg-white text-[#2C398A]" : "bg-[#2C398A] text-white"} mt-10 inline-flex w-full justify-center rounded-[18px] px-5 py-4 text-[15px] font-semibold`}
                  style={featured ? undefined : buttonShadow}
                >
                  Discuss {name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="book-call"
        className="mx-auto max-w-[1320px] px-5 py-16 sm:px-0 sm:py-28"
      >
        <div className="grid overflow-hidden rounded-[30px] bg-[#2C398A] sm:rounded-[48px] lg:grid-cols-[1.1fr_.9fr]">
          <div className="p-6 text-white sm:p-8 md:p-12 lg:p-16 text-center sm:text-left">
            <span className="rounded-[12px]   bg-[#ff5a00] px-3 py-1.5 text-[12px] font-semibold text-white">
              Free 15-minute check
            </span>
            <h2 className="mt-8 max-w-[720px]  text-[30px] font-semibold leading-[1.14] sm:text-[44px] sm:leading-[1.1] md:text-[50px]">
              Stop guessing why claims are being denied.
            </h2>
            <p className="mt-6 max-w-[570px]   text-[16px] leading-[1.65] text-[#a1a1aa] sm:mt-8 sm:text-[18px]">
              Bring one denial report or talk through your current payer issues.
              Srikanth will help you see whether there is a pattern worth
              investigating.
            </p>
          </div>
          <div className="bg-[#ececee] p-4 sm:p-6 md:p-8">
            <div className="h-full rounded-[28px] bg-white p-5 sm:rounded-[36px] sm:p-6 md:p-8">
              <h3 className="text-[26px] font-semibold text-center sm:text-left leading-[1.22] sm:text-[30px] sm:leading-[1.18]">
                On the call, you will cover:
              </h3>
              <div className="mt-8 space-y-3">
                {[
                  "Which payer is causing the most friction",
                  "Which denial codes keep repeating",
                  "Whether your appeal process is consistent",
                  "What kind of monthly report would actually help",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-[22px] bg-[#f4f4f5] p-4 text-[15px] font-medium text-[#18181b]"
                  >
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <a
                href="https://calendly.com/your-link"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-[18px] bg-[#2C398A] px-5 py-4 text-center text-[15px] font-semibold text-white sm:px-6"
                style={buttonShadow}
              >
                <CalendarDays className="h-4 w-4" /> Book free denial check
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-16 sm:px-0 sm:pb-28 lg:grid-cols-[.36fr_.64fr] lg:gap-12"
      >
        <div>
          <h2 className="text-[32px] text-center sm:text-left font-semibold leading-[1.16] sm:text-[42px] sm:leading-[1.14] md:text-[50px]">
            FAQ
          </h2>
          <p className="mt-6 sm:max-w-[280px] text-center sm:text-left text-[16px] leading-[1.6] text-[#71717a] sm:mt-8 sm:text-[18px] sm:leading-[1.5]">
            Ask AI to summarize this page, or book a 15-minute denial check.
          </p>
          <div className="mt-6 flex gap-3 justify-center sm:justify-start">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#f4f4f5] text-[#2C398A] transition hover:bg-[#2C398A] hover:text-white"
              >
                {icon}
              </a>
            ))}
          </div>
          <div className="mt-56 hidden rounded-[28px] w-fit border border-[#d4d4d8] bg-white p-7 lg:block">
            <h3 className="text-[22px] font-semibold leading-[1.25]">
              Still have questions?
            </h3>
            <p className="mt-3 text-[15px] text-[#71717a]">
              Let’s talk — book a 15-minute check.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            [
              "Do you replace our billing team?",
              "No. This supports your existing billing team with monthly denial analysis, appeal letters, and prevention guidance.",
            ],
            [
              "What data do we need to send?",
              "A denial report, ERA/835 file, or monthly remittance summary from your practice management system.",
            ],
            [
              "How fast do we get the first report?",
              "After the required denial data is received, the first report is typically prepared within 5 business days.",
            ],
            [
              "What if we already use a billing company?",
              "That is fine. Many practices still need a second expert review to understand whether denials are being analyzed properly.",
            ],
            [
              "Is this full RCM outsourcing?",
              "No. This is a focused monthly denial intelligence service — not a replacement for your billing operations.",
            ],
            [
              "Is a BAA available?",
              "Yes, a Business Associate Agreement can be used where required, and only minimum necessary billing data should be shared.",
            ],
          ].map(([q, a]) => (
            <details
              key={q}
              className="group rounded-[28px] bg-[#f4f4f5] px-5 py-6 sm:rounded-[36px] sm:px-8 "
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-semibold leading-[1.35] sm:gap-5 sm:text-[20px] sm:leading-[1.3]">
                {q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#71717a] text-white transition group-open:rotate-180">
                  <ChevronDown className="h-4 w-4" />
                </span>
              </summary>
              <p className="mt-5 max-w-[760px] text-[16px] leading-[1.65] text-[#71717a]">
                {a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-[1320px] px-5 pb-10 sm:px-0">
        <div className="flex flex-col justify-between gap-4 rounded-[36px] bg-[#f4f4f5] px-7 py-6 text-[14px] text-[#71717a] md:flex-row">
          <p>
            © {new Date().getFullYear()} Srikanth RCM. Monthly Denial
            Intelligence.
          </p>
          <div className="flex gap-5">
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center gap-1 hover:text-[#2C398A]"
            >
              <Mail className="h-4 w-4" /> Email
            </a>
            <a href={ctaLink} className="hover:text-[#2C398A]">
              Book call
            </a>
          </div>
        </div>
      </footer>

      <a
        href={ctaLink}
        className="fixed bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#2C398A] text-white shadow-xl sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
      >
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </main>
  );
}
