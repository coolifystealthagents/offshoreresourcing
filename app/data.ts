export const site = {
  "domain": "OffshoreResourcing.com",
  "slug": "offshoreresourcing",
  "brand": "Offshore Resourcing",
  "primary": "offshore resourcing",
  "audience": "companies building reliable offshore teams across admin, support, finance, and tech",
  "angle": "role planning, recruiting lanes, QA, replacement coverage, and scorecards",
  "style": "Enterprise resource matrix",
  "dark": "#111827",
  "color": "#475569",
  "accent": "#14b8a6",
  "heroImage": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  "serviceImage": "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
  "alt": "global offshore team video call with dashboards",
  "badge": "Team bench"
} as const;
export const services = [
  { slug: "talent-sourcing-support", title: "Talent Sourcing Support", desc: "Filipino resourcing specialists can handle talent sourcing support with documented workflows, approval limits, and owner review." },
  { slug: "candidate-screening-coordination", title: "Candidate Screening Coordination", desc: "Filipino resourcing specialists can handle candidate screening coordination with documented workflows, approval limits, and owner review." },
  { slug: "interview-scheduling", title: "Interview Scheduling", desc: "Filipino resourcing specialists can handle interview scheduling with documented workflows, approval limits, and owner review." },
  { slug: "recruitment-administration", title: "Recruitment Administration", desc: "Filipino resourcing specialists can handle recruitment administration with documented workflows, approval limits, and owner review." },
  { slug: "workforce-planning-support", title: "Workforce Planning Support", desc: "Filipino resourcing specialists can handle workforce planning support with documented workflows, approval limits, and owner review." },
  { slug: "onboarding-coordination", title: "Onboarding Coordination", desc: "Filipino resourcing specialists can handle onboarding coordination with documented workflows, approval limits, and owner review." },
  { slug: "training-administration", title: "Training Administration", desc: "Filipino resourcing specialists can handle training administration with documented workflows, approval limits, and owner review." },
  { slug: "performance-reporting", title: "Performance Reporting", desc: "Filipino resourcing specialists can handle performance reporting with documented workflows, approval limits, and owner review." },
  { slug: "schedule-coordination", title: "Schedule Coordination", desc: "Filipino resourcing specialists can handle schedule coordination with documented workflows, approval limits, and owner review." },
  { slug: "people-operations-support", title: "People Operations Support", desc: "Filipino resourcing specialists can handle people operations support with documented workflows, approval limits, and owner review." },
  { slug: "compliance-document-administration", title: "Compliance Document Administration", desc: "Filipino resourcing specialists can handle compliance document administration with documented workflows, approval limits, and owner review." },
  { slug: "retention-program-support", title: "Retention Program Support", desc: "Filipino resourcing specialists can handle retention program support with documented workflows, approval limits, and owner review." },
  { slug: "outsourced-vendor-coordination-services", title: "Vendor Coordination Support", desc: "Give staffing suppliers and other approved vendors one request queue with visible commitments, follow-ups, and escalation owners." },
  { slug: "outsourced-event-coordination-agency", title: "Event Coordination Support", desc: "Maintain an event schedule, vendor confirmations, staffing requirements, and show-day handoffs for your event owner." },
  { slug: "outsourced-employee-grievance-handling", title: "Employee Grievance Intake Support", desc: "Help HR capture grievances in an approved channel, track case deadlines, and hand sensitive records to authorized reviewers." },
  { slug: "document-processing-outsourcing", title: "Document Processing and Data Validation", desc: "Process incoming documents into indexed records and surface incomplete fields, duplicates, and differences before approved filing." },
  { slug: "managed-contract-administration-service", title: "Contract Administration Support", desc: "Track contract intake, review status, signed versions and renewal milestones, with legal and commercial decisions assigned to their owners." },
  { slug: "offshore-payroll-support", title: "Offshore Payroll Administration Support", desc: "Collect approved time records, stage payroll changes, and hand your reviewer a pre-run checklist and a clear list of exceptions." },
] as const;

export const serviceDetails = {
  'workforce-planning-support': {
    summary: 'A Filipino workforce planning specialist can organize workload records, coverage notes, and draft staffing views for your manager. Your team still decides headcount, budget, overtime, hiring, and any exception that changes policy.',
    bestTasks: [
      'Combine approved hours, leave records, and workload forecasts in one planning sheet',
      'Flag coverage gaps and prepare options for manager review',
      'Keep role, schedule, and capacity records current after approved changes',
      'Prepare a weekly summary of open roles, planned coverage, and unresolved questions',
    ],
    controls: [
      'Managers approve headcount, hiring plans, overtime, and budget changes',
      'The specialist works only from approved source records and named systems',
      'Draft plans stay unpublished until the manager checks assumptions and exceptions',
      'Access is limited to the workforce records needed for the assigned planning work',
    ],
    firstWeek: [
      { title: 'Share the source records', body: 'Provide approved schedules, leave records, role lists, and one recent planning example.' },
      { title: 'Build a draft view', body: 'The Filipino specialist prepares a planning sheet and marks missing or conflicting information.' },
      { title: 'Review before use', body: 'The manager checks coverage, assumptions, and exceptions before any staffing decision is made.' },
    ],
    faqs: [
      { q: 'Can the specialist decide how many people we need?', a: 'No. The specialist can prepare workload and coverage information, but your manager owns headcount and hiring decisions.' },
      { q: 'What should we provide before the work starts?', a: 'Share approved schedules, leave records, role lists, workload data, and an example of the planning format your team already uses.' },
      { q: 'Can this role approve overtime or leave?', a: 'No. A Filipino specialist can record approved changes and flag conflicts. Your authorized manager approves overtime, leave, and policy exceptions.' },
    ],
  },
} as const;

type BlogPost = { slug: string; title: string; seoTitle?: string; excerpt: string; minutes: number; publishedAt?: string; image?: string };

export const blogSeoTitleOverrides: Record<string, string> = { "offshore-staffing-agency": "offshore staffing agency", "offshore-staffing-company": "offshore staffing company" };

export const blogPosts: readonly BlogPost[] = [
  {
    "slug": "offshore-dev-team",
    "title": "Offshore Dev Team",
    "excerpt": "Practical advice on overcoming challenges and managing offshore development teams for optimal productivity.",
    "minutes": 7,
    "publishedAt": "2026-12-31",
    "image": "/images/blog/2026-12-31/offshore-dev-team.webp"
  },
  {
    "slug": "offshore-staffing-company",
    "title": "Offshore Staffing Company",
    "seoTitle": "offshore staffing company",
    "excerpt": "Learn how offshore staffing companies operate and how they can support your talent acquisition needs.",
    "minutes": 9,
    "publishedAt": "2026-12-30",
    "image": "/images/blog/2026-12-30/offshore-staffing-company.webp"
  },
  {
    "slug": "offshore-outsourcing-pros-and-cons",
    "title": "Offshore Outsourcing Pros and Cons",
    "excerpt": "A balanced exploration of the benefits and challenges associated with offshore outsourcing to inform business decisions.",
    "minutes": 9,
    "publishedAt": "2026-12-29",
    "image": "/images/blog/2026-12-29/offshore-outsourcing-pros-and-cons.webp"
  },
  {
    "slug": "offshore-team",
    "title": "Offshore Team",
    "excerpt": "Explore offshore team with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 8,
    "publishedAt": "2026-12-18",
    "image": "/images/blog/2026-12-18/offshore-team.webp"
  },
  {
    "slug": "remote-staffing-agencies",
    "title": "Remote Staffing Agencies",
    "excerpt": "Explore remote staffing agencies with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 8,
    "publishedAt": "2026-12-17",
    "image": "/images/blog/2026-12-17/remote-staffing-agencies.webp"
  },
  {
    "slug": "staff-augmentation",
    "title": "Staff Augmentation",
    "seoTitle": "staff augmentation",
    "excerpt": "Explore staff augmentation with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 8,
    "publishedAt": "2026-12-16",
    "image": "/images/blog/2026-12-16/staff-augmentation.webp"
  },
  {
    "slug": "philippines-virtual-assistant-workflow-guide",
    "title": "How to scope a Philippines virtual assistant workflow",
    "excerpt": "Choose repeatable tasks, clear handoffs, and manager-owned decisions before adding a Philippines virtual assistant.",
    "minutes": 9,
    "publishedAt": "2026-08-12"
  },
  {
    "slug": "offshore-staffing-agency",
    "title": "Offshore Staffing Agency",
    "excerpt": "Explore offshore staffing agency with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 8,
    "publishedAt": "2026-12-15",
    "image": "/images/blog/2026-12-15/offshore-staffing-agency.webp"
  }
];

export const blogDetails = {
  "offshore-dev-team": {
    "articleType": "sheet-blog",
    "takeaways": [
      "An offshore dev team is a group of coders who work from another country.",
      "Your team sets the goals, tasks, and checks.",
      "Short written notes help when time zones split the day.",
      "Clear owners and small reviews keep quality high."
    ],
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "An offshore dev team is a group of coders who work for your firm from another country. They build and fix software with your own staff. Many firms hire one to cut costs or add skills fast.",
          "The team can own a product, a project, or one part of the code. Your staff still sets the goals and checks the work. Clear roles and steady habits keep the team on track.",
          "Time zones and language can slow work down. Short notes, quick calls, and clear owners fix most of that. This guide shows how to set up and run the team."
        ]
      },
      {
        "heading": "Understanding Offshore Development Teams",
        "paragraphs": [
          "An offshore dev team is a group of coders who work for your firm from another country. They may build new features, fix bugs, or run a whole product. You hire them through a firm or on your own.",
          "This work is often called offshore software development. The team may sit in one office or work from home. They may join your daily work, or they may run one project and then leave.",
          "You don't need to open an office abroad. A partner can employ the coders and handle pay and local rules. Your staff still leads the work.",
          "The team can be small or large. You might start with one coder and one tester. A larger unit can add a lead, designers, and testers, and you pick the size that fits the tasks.",
          "There are two common ways to work. In a staff setup, you hire people and guide their work each week. You pick the tasks and keep control.",
          "In a project setup, you pay a firm to finish a set job. Pick the setup that fits how much control you want."
        ]
      },
      {
        "heading": "Challenges in Managing Offshore Teams",
        "paragraphs": [
          "Language and culture can cause trouble. A simple phrase can mean something else in another country. People may also stay quiet to be polite, so ask open questions and check the reply matches what you meant.",
          "Time zones shrink the shared work window. A quick question can turn into a full day of waiting. You can't move the clock, so write clear requests before you log off.",
          "Trust takes longer to build at a distance. You never see the small wins at a desk nearby. Short video calls help, and so does sharing credit when work goes well.",
          "Different work habits can clash. One side may want daily updates, while the other likes a weekly note. Agree on a rhythm early so both sides know what to expect.",
          "Quality can slip when no one owns the result. Handoffs break when a task leaves one person for another. Name one owner for each chunk of work so nothing gets dropped."
        ]
      },
      {
        "heading": "Best Practices for Effective Management",
        "paragraphs": [
          "Start with a clear plan. Write down what the team must ship and by when. Break big goals into small tasks, and say what done looks like.",
          "Pick one person to lead each team. Give that leader room to make calls. Your in-house lead stays close and clears roadblocks, since two bosses on one task cause confusion.",
          "Hold short, regular check-ins. Atlassian says a daily stand-up is a short meeting for the team to share progress and name blockers. Keep notes where everyone can read them.",
          "When a project needs extra hands, the service handoff should be simple and written down. Offshore Resourcing's [talent sourcing support](https://offshoreresourcing.com/services/talent-sourcing-support) helps you find and set up the right people. Share your goals and the handoff plan with both teams, and name who answers each question.",
          "Review work in small pieces. GitHub Docs says pull requests are proposals to merge code changes, and teammates can review them first. Small changes are easier to read and fix, so give feedback on the code and praise good work in public.",
          "Here is a made-up example with illustrative numbers. Your office closes at 6 in the evening, and the offshore team starts at 7 in the morning. You share one hour from 7 to 8 each morning.",
          "Use that hour for live calls. Send written notes at the end of your day."
        ]
      },
      {
        "heading": "Tools and Technologies to Support Offshore Collaboration",
        "paragraphs": [
          "Use one chat tool for quick questions. Slack says work is organized into channels made for a project or team. Keep one channel per project and pin the latest decisions so no one hunts for them.",
          "Hold video calls for hard talks. Faces cut down on misreading. A short call can settle a tricky point fast, so record it when someone cannot join live.",
          "Track work on a shared board. Each task shows who owns it and what stage it is in. Move cards as work moves so everyone sees the same picture.",
          "Keep the code in one shared repository. A repository is the folder that holds the code and its history. Ask for short pull requests and quick reviews, and run tests on their own so a broken build shows up fast.",
          "Write plans and notes on a shared page. Use clear headings and mark old drafts as old. Then nobody works from stale info."
        ],
        "table": {
          "headers": [
            "Tool type",
            "What it helps with",
            "Simple tip"
          ],
          "rows": [
            [
              "Team chat",
              "Quick questions and shared links",
              "Set one channel per project"
            ],
            [
              "Video call",
              "Hard talks and demos",
              "Record the call and add notes"
            ],
            [
              "Work board",
              "Tasks, owners, and stages",
              "Move each card as work moves"
            ],
            [
              "Code host",
              "Pull requests and reviews",
              "Keep each change small"
            ],
            [
              "Shared page",
              "Plans and meeting notes",
              "Mark old drafts as old"
            ]
          ]
        }
      },
      {
        "heading": "Tips for Building Strong Offshore Team Relationships",
        "paragraphs": [
          "Treat remote teammates like full members of the team. Invite them to planning and demos. Use their names and ask for their ideas, since people who feel heard stay longer.",
          "Make room for small talk. A few minutes at the start of a call helps. Share a little about your week and ask about theirs, since trust grows in those small moments.",
          "Say thank you out loud. Notice extra effort and call it out. Praise in the team chat where others see it, since a little credit goes a long way.",
          "Rotate meeting times if you can. When one side always wakes up early, they burn out. Fair schedules show respect and keep the team steady.",
          "Check in on workload and mood. Ask if the pace feels fair. Watch for signs of stress or confusion, and fix small problems before they grow."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do you manage time zones and communication with offshore teams?",
        "a": "Find a shared hour that both sides can use. Use it for live calls and fast decisions. Outside that hour, lean on clear written notes so work keeps moving."
      },
      {
        "q": "How should we write requests for an offshore dev team?",
        "a": "Write a short note with the goal, the deadline, and any helpful links. Ask for a quick reply to confirm the task is clear. Then check progress at the next check-in."
      },
      {
        "q": "How often should we meet?",
        "a": "Short daily check-ins work well for most teams. Add a longer call each week for planning. Skip meetings that could be a short note instead, and protect time for deep work."
      },
      {
        "q": "What if someone goes quiet?",
        "a": "Reach out privately and kindly. Ask if the task is clear and if they have what they need. Sometimes the problem is a simple block, so fix it and check again soon."
      },
      {
        "q": "How do we keep quality high?",
        "a": "Review small pieces of work often. Name one owner for each task and write down what done means. Check a sample each week before you add more work."
      },
      {
        "q": "What tools do offshore software teams need?",
        "a": "Most teams need chat, video calls, a work board, and one code repository. Pick tools both sides already like. Keep every project in the same shared space."
      },
      {
        "q": "How do we build trust with an offshore dev team?",
        "a": "Include teammates in planning and demos, and ask for their ideas. Praise good work where others can see it. Rotate call times so no one side always loses sleep."
      }
    ],
    "sources": [
      {
        "name": "Offshore Resourcing. Talent Sourcing Support.",
        "url": "https://offshoreresourcing.com/services/talent-sourcing-support"
      },
      {
        "name": "Atlassian. Standups for agile teams.",
        "url": "https://www.atlassian.com/agile/scrum/standups"
      },
      {
        "name": "GitHub Docs. Pull requests.",
        "url": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/getting-started/about-collaborative-development-models"
      },
      {
        "name": "Slack. What is a channel?",
        "url": "https://slack.com/help/articles/360017938993-What-is-a-channel"
      }
    ]
  },
  "offshore-staffing-company": {
    "articleType": "sheet-blog",
    "takeaways": [
      "An offshore staffing company helps you hire staff in another country.",
      "The firm can screen, onboard, and pay the staff.",
      "You keep control of the daily work and the final call.",
      "Clear rules and checks keep the work on track."
    ],
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "An offshore staffing company helps you hire staff who live in another country. You pay the firm to find them and set up the work.",
          "The firm can screen staff, run pay, and handle local rules. Your team still leads the work and sets the tasks.",
          "This setup can cut costs and widen your search for skills. It works best when the role is clear and you check the work."
        ]
      },
      {
        "heading": "What is an Offshore Staffing Company?",
        "paragraphs": [
          "An offshore staffing company is a firm that helps you build a team in another country. It looks for staff with the skills your role needs. Then it helps you hire them and start the work.",
          "Think of the firm as a bridge to skilled staff abroad. You say what the role needs. The firm finds people who fit that list.",
          "In many setups, the firm is the legal boss of the staff. It pays them and handles their benefits and local rules. Your team still sets the daily tasks.",
          "The word \"offshore\" means the work moves to another country. The staff may work from home or from an office. You don't need to open an office there.",
          "Teams often hire offshore staff for customer support, bookkeeping, data entry, and software work. Soft Suave lists IT, software, customer service, accounting, and other roles.",
          "This setup is not the same as a full project handoff. In a project, you pay a firm to finish a job. With staffing, you hire a person and guide their work each week.",
          "An offshore staffing company is a kind of staffing agency. A local staffing agency looks for staff near you. An offshore firm looks across borders for talent.",
          "Some firms also run offshore recruitment for you. They may screen and test people before you meet them. Ask if the firm hires the staff or just finds them.",
          "The best place for a role depends on your needs. Soft Suave says India has a large IT and back office base. It says the Philippines has strong customer support and finance teams, and Mexico shares hours with US teams.",
          "Your team still owns the work. Write down the tasks, hours, tools, and checks. Name the boss for each task and the person who can say yes.",
          "Most firms take care of the local papers and pay. Still, ask who is the legal boss of the staff. The rules differ by country, so ask a local expert.",
          "Ask if the firm keeps the staff on its own pay records. If it does, the firm may set the pay date and hold the records. Your team then gives the daily tasks and checks the work."
        ]
      },
      {
        "heading": "Services Offered by Offshore Staffing Companies",
        "paragraphs": [
          "Offshore staffing firms offer a few core services. The exact list depends on the firm and the role. Ask for a short list in writing.",
          "Most firms start with a role plan. They learn your goals, tools, and hours. Then they write a short brief for the search.",
          "Next comes the search and screen. A firm may post the role and read each resume. It may also test skills and check past work.",
          "Some firms add onboarding help. They may set up accounts, tools, and training. They may also write a short guide for the first week.",
          "Pay and local rules are another common service. The firm may run pay and hold the staff contract. It may also track leave and local benefits.",
          "Many firms offer ongoing help after launch. They may help with coaching, reviews, and cover for a new hire. Some will help you find a new person if the fit is wrong.",
          "Some firms focus on one field, like IT or health care. Others cover many roles across a firm. Ask if your role is a core part of their work or a rare request.",
          "The service handoff is where one team passes work to the next. Name who sends the task, who checks it, and when it goes back. When you hand off the search, use [talent sourcing support](https://offshoreresourcing.com/services/talent-sourcing-support) to prep a short list, and your boss makes the final pick.",
          "You can also buy one service at a time. You may use a firm for the search and run pay in house. Ask which parts come as a bundle and which ones cost more.",
          "Ask how the firm shares news during a search. A short weekly note with names and dates shows where things stand. It also helps you step in if a role is stuck."
        ],
        "table": {
          "headers": [
            "Service",
            "What it often covers",
            "What to ask"
          ],
          "rows": [
            [
              "Role planning",
              "Goals, tools, hours, and a short role brief",
              "Who writes the brief and who signs off?"
            ],
            [
              "Search and screen",
              "Job posts, resume review, skill tests",
              "How do you test skills for this role?"
            ],
            [
              "Onboarding",
              "Accounts, tools, training, first-week plan",
              "Who sets up access and checks it?"
            ],
            [
              "Pay and local rules",
              "Payroll, contract, leave, local benefits",
              "Who is the legal boss of the staff?"
            ],
            [
              "Ongoing support",
              "Coaching, reviews, cover for a new hire",
              "How fast can you find a new fit?"
            ]
          ]
        }
      },
      {
        "heading": "Benefits of Partnering with Offshore Staffing Firms",
        "paragraphs": [
          "A wider search is a clear gain. Soft Suave notes that offshore firms help teams find staff in other countries. Your local area may not have enough people with one skill.",
          "A wider search can reach more people. That can help you fill a role that is hard to fill at home. You can pick from a larger set of skilled staff.",
          "Cost is a second common reason teams look offshore. Virtual Ventures says offshore staff can help cut costs. Compare the full cost before you sign.",
          "Pay is not the whole bill. Add fees, tools, training, and boss time. A low rate can cost more in the end.",
          "Staffing firms can help you grow or shrink the team with less fuss. Virtual Ventures lists fast scaling and lower overhead as gains. A partner can help you add staff for a busy season.",
          "Time zones can also help the work move. A task can start while your office sleeps. It can land back with you in the morning.",
          "That gain needs clear notes and shared hours. Pick a short block of time when both teams are on. Put the hours and reply rules in writing.",
          "A partner can take setup work off your plate. It can handle the ads, checks, pay, and papers. Your team can focus on the tasks that need your own staff.",
          "You can test a new role with less risk. Start with one person and a small set of tasks. Then add staff only when the work is clear and safe.",
          "You may also get cover when a staff member takes leave. Ask if the firm keeps a backup who knows the tasks. A simple cover plan can keep the work from stalling.",
          "A partner can also bring tools you don't have yet. It may supply a time clock, a shared drive, or a test bank. Ask who pays for each tool and who owns the data.",
          "A good firm may also share tips from many teams. Ask how it trains staff and checks the work. Ask what help comes with the price."
        ]
      },
      {
        "heading": "How to Choose the Right Offshore Staffing Company",
        "paragraphs": [
          "Start with the work, not the firm. Write down each task you want to move. List the skills, tools, hours, and checks it needs.",
          "Make a short list of two or three firms. Give each firm the same role brief. Compare their answers side by side so the choice is fair.",
          "Pick one small test first. Choose a task with clear steps and a clear result. Add more work only when the first task runs well.",
          "Check the firm's past work in your kind of role. Ask if it has placed staff in a job like yours. Soft Suave says to ask about real cases and the team that will do the work.",
          "Ask how the firm finds and checks staff. A good partner will share its steps and its score card. It will also tell you how long a search may take.",
          "Ask who does what. Name the legal boss, who pays, who trains, and who can end the role. Get the answers in writing.",
          "Ask who sets the hours and how the work is done. The IRS says the right to control the work is a main test for worker status. Rules differ by country, so ask a local expert about your setup.",
          "Ask how the firm talks to you each week. Pick one shared channel and one time for a short check-in. Clear notes help both sides fix small problems fast.",
          "Ask how the firm will help if the first person does not fit. Find out if a swap is free or if it costs more. Ask how long the swap may take.",
          "Watch for a firm that hides its steps or rushes you to sign. A good partner will take time to learn your tasks. It will also say clearly what it does not do.",
          "Run the full cost for a year. Add pay, fees, tools, training, and boss time. Here is a made-up example with illustrative numbers.",
          "Offer A costs $1,000 a month with a $600 setup fee. Offer B costs $1,150 a month with no setup fee. Over 12 months, Offer A costs $12,600 and Offer B costs $13,800.",
          "Check the terms for swaps, trial rules, and exit. Ask how you get your files back and how much notice you must give. A clear exit plan protects you if the fit turns out wrong.",
          "Ask how the firm keeps data safe. Give each person only the access the task needs. Use named accounts and turn them off when the work ends.",
          "Talk to two past clients if you can. Ask if the work was on time and correct. Ask how the firm fixed a problem when one came up.",
          "Then pick a small start. Set a date to review the work and the cost. Keep the plan only if it passes those checks."
        ]
      },
      {
        "heading": "Case Study: Offshore Staffing in Action",
        "paragraphs": [
          "Here is a real firm that shows how the model works. Virtual Ventures Corp is an offshore staffing company. Its site lists offshore staffing, recruitment process outsourcing, business process outsourcing, and a virtual call center.",
          "Its site lists the roles it fills across many fields. These include IT support, software development, marketing, sales, accounting, and bookkeeping. It also lists HR recruitment, customer service, healthcare, and admin work.",
          "That scope is broad, so ask which roles the firm fills most. Ask for a recent case in your field. A firm that knows your tasks can start faster.",
          "The firm says it picks from the top 2% of virtual staff. It also claims a 97.3% retention rate. Those are the firm's own numbers, not an outside audit.",
          "Its site lists four steps. It checks your needs, builds a custom team, grows the team, and helps with the handoff.",
          "The firm also lists gains it says clients get. These include a wider talent pool, lower costs, fast scaling, and round-the-clock cover. It also says it cuts overhead.",
          "Here is a made-up example with illustrative numbers. A small firm needs help with data entry and simple checks. It starts with one trained person for 20 hours a week.",
          "After one month, the boss checks a sample of the work each week. If the work is clean, the firm can add more tasks. If it is not, the firm can fix the plan or try a new person.",
          "A buyer can learn from how this firm shows its steps and its own track record. The site lists the fields it serves, so a buyer can check the fit. Ask every firm for the same clear facts.",
          "The case shows the main split of duties. The firm runs the search and the setup. Your team leads the work and checks the result."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is an offshore staffing company?",
        "a": "A firm that helps you hire and manage staff in another country. It may screen people, run pay, and handle local rules. You still lead the daily work."
      },
      {
        "q": "How is an offshore staffing company different from a staffing agency?",
        "a": "An offshore staffing company is a type of staffing agency. The main difference is where it looks for staff. It searches across borders, not just near your office."
      },
      {
        "q": "What services do offshore staffing companies offer?",
        "a": "They often help with role planning, search, screening, onboarding, pay, and ongoing help. Some firms also add training and cover for a new hire. Ask for the full list in writing."
      },
      {
        "q": "How do I choose an offshore staffing company?",
        "a": "Start with a clear task list and one small test. Ask how the firm checks skills and who is the legal boss. Compare the full cost and the exit terms before you sign."
      },
      {
        "q": "What risks should I watch for?",
        "a": "Work quality, clear talk, and data access are common risks. Soft Suave lists quality, communication, and data safety as key risks. Use short checks and narrow access to lower them."
      },
      {
        "q": "How long does it take to start?",
        "a": "The time depends on the role and the firm. Ask how long each step takes before you start. A clear plan with dates helps you judge the fit."
      },
      {
        "q": "Do offshore staffing companies work with small teams?",
        "a": "Yes. Many firms place one person or a small team. Ask if the firm charges a setup fee for a short role, since a small test can show if the fit is right."
      }
    ],
    "sources": [
      {
        "name": "Virtual Ventures. Offshore Staffing.",
        "url": "https://www.virtualventurescorp.com/services/offshore-staffing"
      },
      {
        "name": "Soft Suave. Best Offshore Staffing Companies in 2026: 10 Firms to Consider.",
        "url": "https://www.softsuave.com/blog/offshore-staffing-companies/"
      },
      {
        "name": "IRS. Independent contractor (self-employed) or employee?",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee"
      }
    ]
  },
  "offshore-outsourcing-pros-and-cons": {
    "articleType": "sheet-blog",
    "takeaways": [
      "Offshore outsourcing can cut costs and add flexible staff.",
      "Clear rules and checks help protect quality.",
      "Time zones and culture can slow down teamwork.",
      "Compare the total cost and the risks before you sign."
    ],
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "Offshore outsourcing means you pay a team in another country to do work for your firm. You can hand off tasks like customer support, bookkeeping, or software work.",
          "It can cut costs and help you grow fast. It can also bring quality, language, and data risks.",
          "The choice fits best when the work is clear and you can check the results. Start with one small task and test it first."
        ]
      },
      {
        "heading": "Introduction to Offshore Outsourcing",
        "paragraphs": [
          "In offshore outsourcing, a company pays a firm in another country to do some of its work. The team may answer calls, keep books, write code, or enter data. You hire the firm, and that firm runs the team.",
          "Many firms try it to lower costs. A 2024 Deloitte survey asked more than 500 executives.",
          "It found that firms now want skilled talent and agility, as well as lower costs. So price is only one part of the choice.",
          "The work can span a few hours a week or a full team. You might start with one small task. Then you can add more work if the first steps go well.",
          "Before you start, name the tasks you want to move. List the tools, hours, and checks each task needs. That list helps you compare offers and spot gaps.",
          "Offshore outsourcing is one way to get help. You can also hire a local firm or use your own team abroad. Each path has its own cost and its own level of control.",
          "Good first tasks have clear steps and a clear end. Data entry, ticket triage, and simple research can fit well. Work that needs fast talks or deep trust may need a closer setup."
        ]
      },
      {
        "heading": "Key Advantages of Offshore Outsourcing",
        "paragraphs": [
          "Cost savings is often the first reason firms look offshore. Some countries have lower pay rates, so the same task can cost less. Deloitte's 2024 survey says cost reduction is still a main reason firms use outside partners.",
          "The full cost can still surprise you. Management time, training, tools, and fees all add up.",
          "Here is a made-up example with illustrative numbers. You pay $2,000 a month for a local role and $900 a month for an offshore role. You also spend $350 a month on manager time and tools.",
          "So the real saving is $750 a month. That's less than the gap in pay alone.",
          "You can also grow your team with ease. Add people for a busy season, a product launch, or a backlog. Then trim the team when the work slows down.",
          "Deloitte reports that firms value agility and flexible delivery more and more. A partner can fit your team's needs as the work changes.",
          "Offshore teams can also widen your talent pool. A small city may not have enough people for one skill. A global search can reach more people.",
          "GitLab runs as an all-remote company across 65+ countries. The handbook shows how far a remote team can reach when the work is set up well.",
          "Time zones can help too. Work can move forward while your office sleeps. For example, a coding task can run overnight and land before your morning stand-up.",
          "That gain only works with clear notes and set handoff hours. Without them, the work just waits for someone to wake up.",
          "A partner can also take setup work off your plate. It may handle hiring, pay, and local rules. Your team then leads the work and checks the output.",
          "Keep a clear owner for each task so nothing slips. That owner can answer questions and fix small issues before they grow.",
          "A good partner also brings its own managers and trainers. That can speed up the start of a new team. Ask what support comes with the price."
        ]
      },
      {
        "heading": "Potential Disadvantages and Risks",
        "paragraphs": [
          "Quality control is a common worry. A team may miss a step or use a local habit that doesn't fit your firm. Clear samples and short reviews can lower this risk.",
          "If you can't check the work, the saving means little. Plan who checks the output and how often before work starts.",
          "Communication gaps can slow everything down. A worker may send a short reply that seems rude or vague. Words, jokes, and feedback styles don't always travel well.",
          "GitLab's culture guide covers teams across 67+ countries and regions. It says they need extra care in how they write and speak. Set plain rules for updates and ask people to check that they understood.",
          "Time zones can turn a quick question into a day-long wait. You may need shared reply hours and one urgent channel. Pick two hours each day when your team and the partner are both online.",
          "That small overlap can keep small issues from growing. Write the hours in the contract so everyone knows when to expect a reply.",
          "Data security is a serious risk. Outside staff may need access to private records.",
          "NIST has a guide on supply chain risk. It says firms should treat vendor risk as part of their own security plan.",
          "Give each person only the access the task needs. Use named accounts and turn them off when the contract ends.",
          "Hidden costs can also show up later. Deloitte's 2024 survey says firms often see fewer benefits when governance and contracts are weak. Weak terms can lead to extra fees or slow fixes.",
          "Lock-in is another risk, since it can be hard to move the work later. TechTarget notes that lock-in, business disruption, and public backlash can all hurt a firm that outsources.",
          "Legal rules need a close look too. The IRS says the right to control how work is done is a main test for worker status. A remote worker may be an employee if you control what they do and how they do it.",
          "Rules differ by country. Ask a local expert about your setup before you sign.",
          "Your own team may also feel the change. Some staff may worry about their roles or feel left out of talks.",
          "TechTarget notes that public backlash can hurt a firm. That can happen when people think it is trading local jobs for lower costs.",
          "Share the reason for the move and keep local staff in the loop. A clear plan for who does what can ease those fears.",
          "Your managers still own the work. They must set goals, answer questions, and check results. If they're already stretched, the new team can stall."
        ]
      },
      {
        "heading": "Comparing Outsourcing vs Offshoring",
        "paragraphs": [
          "Outsourcing and offshoring aren't the same thing. Outsourcing is about who does the work. Offshoring is about where the work happens.",
          "Outsourcing means you give a task to another firm. That firm runs the work and its staff. You still set the goal and check the result.",
          "The firm may be in your country or in a distant one. The main point is that another firm owns the work.",
          "Offshoring means the work moves to another country. You may hire a foreign firm to do it. Or you may set up your own office and team abroad.",
          "The second setup is often called captive offshoring. You own the team, but it sits in another country.",
          "You can combine both ideas. With offshore outsourcing, a foreign firm runs the work. Onshore outsourcing means a local firm does it.",
          "Nearshore outsourcing sits between the two. In that setup, a firm in a nearby country does the work.",
          "TechTarget defines these types by the provider's location. Onshore vendors sit in the same country, which can make talks and oversight easier. Nearshore vendors sit in nearby countries, so time zones and culture may be closer.",
          "Offshore vendors sit far away. Cost is often the main draw, but the gap in hours and culture can be wider.",
          "Pick the mix that fits the task. A task that needs quick back-and-forth may work best with a nearby team. A task with clear steps and few calls may fit an offshore partner.",
          "Here is a made-up example. A firm hires a local bookkeeping firm to do its taxes. That is onshore outsourcing.",
          "If it hires a firm in another country for the same job, that is offshore outsourcing. The task is the same, but the work moves across a border."
        ]
      },
      {
        "heading": "Making Informed Decisions for Your Business",
        "paragraphs": [
          "Start with the work itself. Write down each task you want to move. List the skills, tools, hours, and checks it needs.",
          "Then ask whether a remote partner can do it well. Clear, repeatable tasks make the best first test.",
          "Pick one small test first. Choose a task with clear steps and a clear result. For example, let the partner clear a batch of support tickets.",
          "Check the output each week and write down the gaps. Add more work only when the first task runs well.",
          "Pick a few checks for each task. Good checks can be on-time delivery, error rate, and clear notes. Keep the list short so the team can use it each week.",
          "Plan the service handoff in writing. Say who sends the work, who checks it, and when updates go out. Write down who owns each step.",
          "If you need help checking people before they start, read about [candidate screening coordination](https://offshoreresourcing.com/services/candidate-screening-coordination). A clear handoff keeps work from getting lost.",
          "Protect private data from day one. Give each person only the access they need for the task. Use named accounts and turn them off at the end.",
          "Check how the partner stores and shares your records. Ask who can see the data and how their team is trained.",
          "Run the full cost before you sign. Add pay, fees, tools, training, manager time, and exit costs. Here is another made-up example with illustrative numbers.",
          "Offer A looks cheap at $8 an hour, but it adds a $1,500 setup fee. Offer B costs $10 an hour with no setup fee.",
          "Over 500 hours, Offer A costs $5,500 and Offer B costs $5,000. The lower rate didn't win.",
          "Check the contract and the legal setup. Ask who sets hours, who pays taxes, and who can end the deal. Ask how the partner handles swaps and data return.",
          "Get the main terms in writing. Ask a local expert about your country's rules.",
          "Weigh the pros and cons of offshore outsourcing before you sign. Look at each row and mark the points that matter most for your team.",
          "End with a clear review point. Set a date to review the results with your team. Ask if the work is on time, correct, and safe.",
          "Keep the setup only if it passes those checks. If it fails, fix the steps or stop the work.",
          "Plan the exit before you start. Ask how you get your files back and how much notice you must give. A clean exit plan protects you if the fit turns out wrong."
        ],
        "table": {
          "headers": [
            "Area",
            "Pros",
            "Cons"
          ],
          "rows": [
            [
              "Cost",
              "Lower pay rates and less overhead in some countries",
              "Fees, manager time, training, and exit costs can add up"
            ],
            [
              "Talent",
              "A wider search for skills and more people to pick from",
              "You must check skills and fit before you trust the team"
            ],
            [
              "Flexibility",
              "You can add or trim staff as work changes",
              "Ramp-up and cleanup take time and planning"
            ],
            [
              "Quality",
              "A good partner brings trained staff and clear steps",
              "Distance and unclear rules can hide mistakes"
            ],
            [
              "Communication",
              "Time zones can keep work moving overnight",
              "Gaps in language, culture, and hours can slow replies"
            ],
            [
              "Data security",
              "A strong vendor may have sound controls",
              "Shared access can raise breach and misuse risk"
            ],
            [
              "Control",
              "Your local team can focus on core work",
              "You have less day-to-day sight of the work"
            ],
            [
              "Legal",
              "A partner may handle hiring, pay, and local rules",
              "Worker status and contracts still need local review"
            ]
          ]
        }
      }
    ],
    "faqs": [
      {
        "q": "Is offshore outsourcing the same as offshoring?",
        "a": "No. Outsourcing is about who does the work, while offshoring is about where the work happens. You can outsource onshore, nearshore, or offshore."
      },
      {
        "q": "What is a common risk of offshore outsourcing?",
        "a": "Quality and communication are common risks. Data access and hidden costs also need close checks. Clear steps and regular reviews lower these risks."
      },
      {
        "q": "How can I check quality with an offshore team?",
        "a": "Pick a sample of work and check it against a short score card. Review the sample each week at first. Share one clear fix for each gap you find."
      },
      {
        "q": "Does offshore outsourcing always save money?",
        "a": "No. Fees, tools, manager time, and training can eat up the gain. Compare the full cost before you sign."
      },
      {
        "q": "What should I ask before signing?",
        "a": "Ask who does what, who pays taxes, and how the work will be checked. Ask about fees, swaps, data return, and exit terms. Get the answers in writing."
      }
    ],
    "sources": [
      {
        "name": "Deloitte 2024 outsourcing survey",
        "url": "https://www.deloitte.com/us/en/services/consulting/articles/global-outsourcing-survey.html"
      },
      {
        "name": "TechTarget BPO guide",
        "url": "https://www.techtarget.com/searchcio/definition/offshore-outsourcing"
      },
      {
        "name": "GitLab All Remote",
        "url": "https://handbook.gitlab.com/handbook/company/all-remote/"
      },
      {
        "name": "GitLab culture guide",
        "url": "https://handbook.gitlab.com/handbook/company/culture/cross-culture-collaboration-guide/"
      },
      {
        "name": "NIST supply chain security guide",
        "url": "https://csrc.nist.gov/pubs/sp/800/161/r1/final"
      },
      {
        "name": "IRS worker status guide",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee"
      }
    ]
  },
  "offshore-team": {
    "articleType": "sheet-blog",
    "takeaways": [
      "An offshore team works from another country.",
      "Clear goals and handoffs keep the work on track.",
      "Review results each week and fix problems early."
    ],
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "An offshore team is a group of workers in another country who support your company. They can handle tasks like client support, billing, or software work. A clear plan helps the team do good work."
        ]
      },
      {
        "heading": "Steps to building a successful offshore team",
        "paragraphs": [
          "Start with the work first. List the tasks you want to move offshore. Write down the skills each task needs.",
          "Pick a small first project. Choose one job with clear results. For example, let the new team answer a set of support tickets.",
          "Hire for skill and clear talk. Test the real task before you hire. Ask each person to explain their work in simple steps.",
          "Set up a shared space before day one. Give each new person a login, a task list, and a named contact in your office. A simple welcome list prevents a slow start.",
          "Plan the service handoff in writing. Say who does what, when updates go out, and who approves the work. If you need help finding and setting up remote staff, read about [talent sourcing support](https://offshoreresourcing.com/services/talent-sourcing-support)."
        ]
      },
      {
        "heading": "Common challenges with offshore teams",
        "paragraphs": [
          "Clear problems are easier to fix than vague ones. Most trouble comes from missing context or unclear rules. Here are the issues that come up most often.",
          "Time zones slow down quick questions. A small question can wait a whole day for a reply. Set shared reply hours and use one chat channel for urgent items.",
          "Language gaps can cause mix-ups. A worker may say yes without fully following the steps. Ask people to repeat the task in their own words.",
          "Trust takes time to grow. Managers sometimes watch every move, or they give no feedback at all. Agree on a few clear measures and check them each week."
        ]
      },
      {
        "heading": "Best practices for managing offshore collaboration",
        "paragraphs": [
          "Good management comes from clear habits. Simple routines work better than complex systems. Share the same goals with every site.",
          "People should know what a good week looks like. Post the top three goals where everyone can see them. Then link each person's tasks to those goals.",
          "Hold short, regular check-ins. Keep them focused on progress and blockers. Use video on some calls so people get to know each other.",
          "Send notes after each call. That way no one misses key facts. Keep the notes short and easy to find.",
          "Give feedback early and in private. Praise good work in public. When something goes wrong, talk about the work and ask how to improve.",
          "Write each choice in one place. Remote work suffers when key facts live in one lead's head. A shared log helps new people catch up."
        ]
      },
      {
        "heading": "Case insights from personal experiences",
        "paragraphs": [
          "The two stories below are made up examples, not reports from real clients. They show how simple changes can solve common team problems.",
          "Here is one illustrative story about a late daily report. A small team sent its report at random times. The lead thought the team was lazy.",
          "A closer look showed the report had no clear due time. The team agreed to send it before the start of each office day. The late reports stopped within a week.",
          "Here is a made up case about a confusing checklist. A new hire checked off steps without adding notes. The work passed the checklist but missed the client's main goal.",
          "The lead added one line to each step. It asked for a short note. Now the lead could see where the thinking went wrong.",
          "Ask what facts the worker was missing. Then fix that gap with a clearer rule or tool."
        ]
      },
      {
        "heading": "Tools and technologies for offshore teams",
        "paragraphs": [
          "Good tools help work stay visible. They also keep talks calm.",
          "Pick a small set and make it the rule. Too many apps create extra places to miss a message.",
          "Use one chat app for quick talk. Keep project tasks in one shared board. Store final files in one shared drive.",
          "Make sure everyone knows where each kind of question goes. For calls, use a video tool with clear audio and screen sharing. Record calls when it helps people in other zones catch up.",
          "Keep call videos private and share them only with the team. That rule protects clients and staff.",
          "Track the work in a simple board. The goal is to spot blockers early and help the team.",
          "Choose tools your team can open on a normal laptop. Test them together before you start."
        ]
      },
      {
        "heading": "Measuring offshore team performance",
        "paragraphs": [
          "Measure the work results instead of hours online. Hours show effort. Results show what got done.",
          "Pick a few measures that match your first goals. Common measures include on-time delivery, quality checks, and response time. Add client feedback if the team talks to clients.",
          "Pick only the measures you will review. Too many numbers make it easy to ignore all of them.",
          "Review results on a set schedule. Once a week, look at the measures with the team. Ask what helped and what got in the way.",
          "Use the answers to adjust your plan. Small changes each week keep the team moving the right way."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do you address common issues in offshore teams?",
        "a": "Name the exact problem with an example. Ask the person closest to the work what they need. Fix one cause at a time and write down the change."
      },
      {
        "q": "How do we fix missed deadlines?",
        "a": "Check whether the due time was clear. Look at the workload and tools. Then agree on a realistic date and a rule for delays."
      },
      {
        "q": "How do we fix poor communication?",
        "a": "Set reply hours and one urgent channel. Ask people to repeat tasks in their own words. Check that these habits are used each week."
      },
      {
        "q": "How do we fix low trust?",
        "a": "Share the goals and measures openly. Give feedback early and in private. Keep small promises on both sides."
      },
      {
        "q": "How do we fix dropped handoffs?",
        "a": "Write the handoff steps in one place. Name who sends and who checks each item. Review the list at each weekly meeting."
      }
    ],
    "sources": [
      {
        "name": "Offshore Resourcing. Talent Sourcing Support.",
        "url": "https://offshoreresourcing.com/services/talent-sourcing-support"
      },
      {
        "name": "GitLab. All-Remote Handbook.",
        "url": "https://handbook.gitlab.com/handbook/company/all-remote/"
      }
    ]
  },
  "remote-staffing-agencies": {
    "articleType": "sheet-blog",
    "takeaways": [
      "They help you find and hire remote workers.",
      "Your team still leads the daily work.",
      "Ask who employs the worker and who pays."
    ],
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "Remote staffing agencies help firms find and hire people who work from home. They look for people, check skills, and may handle pay and local rules. You still lead the work and pick the right person."
        ]
      },
      {
        "heading": "Introduction to remote staffing agencies",
        "paragraphs": [
          "Remote staffing agencies are firms that help a company hire people who work from another place. Some find people in the same state. Some hire across the world.",
          "The agency may run the search and check skills. It may also handle pay.",
          "These agencies can fill one role or a whole team. They cover jobs like helper, support agent, bookkeeper, or coder.",
          "A small firm can get help fast. It does not need a full hiring team.",
          "Picture a small shop that needs one person to answer emails four hours a day. A staffing agency can find two or three people who fit.",
          "The shop owner picks one. This is just a picture, not a real result.",
          "Read the deal with care. Some firms act as the employer, and others just help you hire. The next parts show how to tell them apart.",
          "The words can be confusing. A staffing agency finds people for a firm. Some help with a single hire.",
          "Others take on a whole service. Ask what the firm will do for you."
        ]
      },
      {
        "heading": "Nationwide staffing and workforce solutions",
        "paragraphs": [
          "Nationwide staffing means an agency can fill roles in many states. Workforce solutions is a wide term. It can mean hiring, training, pay, or planning for staff.",
          "ShareSTAFF is one firm that uses both terms. Its home page says it offers staffing and workforce help across the country.",
          "It lists three main areas: healthcare, industrial, and professional jobs. It also lists HR and business help.",
          "A firm may say it serves the whole country. It may still have no local office near you. Ask how it fills roles in your state.",
          "Some agencies focus on one area, and others cover many. Ask where the agency has placed people for your kind of role. Then ask if it can fill a remote role in your state.",
          "Your firm may keep some tasks in house. For the first steps, you can use [talent sourcing support](https://offshoreresourcing.com/services/talent-sourcing-support).",
          "That service can prep a list of people to review. Your manager still makes the final pick."
        ]
      },
      {
        "heading": "Top staffing agencies for remote job placements",
        "paragraphs": [
          "Below are five staffing agencies with public services and links to their own sites. The list helps you compare and learn.",
          "It is not an endorsement. Check each site for current remote roles and terms.",
          "Each firm names its focus on its own site. Keep your task list nearby as you read. A firm that hires drivers may not be the best fit for a remote bookkeeper.",
          "Ask each firm one simple question: Does your team place remote staff for this exact job? Then ask who is the legal employer and who pays the worker."
        ],
        "table": {
          "headers": [
            "Agency",
            "Main focus and specialties",
            "What to check first"
          ],
          "rows": [
            [
              "ShareSTAFF",
              "Nationwide staffing and workforce help in healthcare, industrial, and professional roles",
              "Ask if it fills remote roles for your job type."
            ],
            [
              "Kelly Services",
              "Workforce plans and staffing, plus managed services like MSP, RPO, and SOW work",
              "Ask which service fits one remote hire."
            ],
            [
              "Robert Half",
              "Staffing in finance, law, and tech roles",
              "Ask which office covers your state."
            ],
            [
              "Aquent",
              "Marketing, design, and creative staffing",
              "Ask how it checks work samples."
            ],
            [
              "Randstad USA",
              "Staffing in finance, tech, warehouse, and admin roles",
              "Ask which local team handles your role."
            ]
          ]
        }
      },
      {
        "heading": "Benefits of using remote staffing agencies",
        "paragraphs": [
          "A wider search can give you more people to choose from. You can find skilled people who do not live near your office. This helps when local hiring takes too long.",
          "The agency also saves time for your team. It runs the ads, reads resumes, and checks skills. Your managers can meet a short list and skip sorting hundreds of resumes.",
          "You can also start small. Many teams add one person for a few hours a week. If the work grows, they can add more, and if it does not, they can stop.",
          "A wider pool can also lower cost. Pay and fees still count, so compare the total cost with a local hire.",
          "Some firms also hand over pay and contracts. That can cut the setup work for you. Manager time and fees still cost money, so ask for the full cost before you sign."
        ]
      },
      {
        "heading": "Challenges in remote staffing and mitigation strategies",
        "paragraphs": [
          "Remote work has real risks. These tips can help you lower them.",
          "A poor fit can still happen. Check work samples during the first week. Write down a clear score card and a review date, and act fast if the fit is wrong.",
          "Time zones can slow work. Set the hours that need to overlap and pick one shared time for a daily check-in. Put both in the deal.",
          "Private data can leak if access is too wide. Give each worker only the access needed for the task. Use a named owner for each login, and remove the access when the work ends.",
          "The agency may not be the employer. Ask who sets hours, who pays taxes, and who can fire the worker. Get the answer in writing to avoid legal trouble, and talk to a local expert for your state or country.",
          "Work can slip without in-person checks. Use clear tasks, notes, and a short report each week. Tie the report to the score card, then talk about the gaps.",
          "Good notes help a new worker learn fast. Keep a shared list of steps and updates. Point to one owner for each task."
        ]
      },
      {
        "heading": "Tips for selecting the right agency",
        "paragraphs": [
          "Start with a short task list. Write down the work, hours, tools, and skill level. Name who checks the work and who can approve changes.",
          "Learn about the search steps. A good partner explains how it checks skills and past work. It also tells you how long the search may take.",
          "Ask who does what. Name the legal employer, the pay steps, the tax duties, and the manager. Get the deal in writing and read each line with care.",
          "Ask for the full cost. A low hourly rate can hide other fees. Ask about start fees, trial rules, swaps, and exit terms, then compare the total cost for one year.",
          "Request two or three checks. A firm that shares its screening steps and score card is easy to trust. Pick the firm that fits your plan.",
          "Start with a small test. Give one worker a few tasks with clear checks. Review the output in the first week, then add more work only if the results are clean."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What do remote staffing agencies do?",
        "a": "They find and check people who work from home. They may also run pay, contracts, and local rules. You still lead the work and pick who joins."
      },
      {
        "q": "Are remote staffing agencies the legal employer?",
        "a": "Not always. It depends on the deal and the rules in your state or country. Ask who sets hours and who pays taxes, and get the answer in writing."
      },
      {
        "q": "How do I check a remote worker?",
        "a": "Give one small task and a clear checklist. Check the first results in the first week. Fix gaps in the plan before you add more work."
      },
      {
        "q": "How much do remote staffing agencies cost?",
        "a": "Fees differ by firm and role. Some charge a fee for each worker they place, and others charge for time worked. Ask for the full cost in writing before you sign."
      }
    ],
    "sources": [
      {
        "name": "ShareSTAFF. Home - Nationwide Staffing & Workforce Solutions.",
        "url": "https://sharestaff.net/"
      },
      {
        "name": "Kelly Services. Workforce Strategy & Solutions.",
        "url": "https://www.kellyservices.us/"
      },
      {
        "name": "Robert Half. Staffing, Recruitment & Job Search.",
        "url": "https://www.roberthalf.com/us/en"
      },
      {
        "name": "Aquent. Creative Staffing.",
        "url": "https://aquent.com/"
      },
      {
        "name": "Randstad USA. Staffing Agency for Job Seekers and Employers.",
        "url": "https://www.randstadusa.com/"
      }
    ]
  },
  "staff-augmentation": {
    "articleType": "sheet-blog",
    "takeaways": [
      "It adds people for a set time.",
      "Your team leads the daily work.",
      "Clear terms keep the handoff smooth."
    ],
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "Staff augmentation means adding workers to your team for a set time. They fill a skill gap or help finish a project. Your team still leads the daily work.",
          "A partner finds and checks the workers. You pick who joins.",
          "You also set the tasks. The deal should say who employs each worker."
        ]
      },
      {
        "heading": "Definition and overview of staff augmentation",
        "paragraphs": [
          "Staff augmentation means bringing extra workers into your team for a set time. They fill a real skill gap or help finish a project.",
          "You keep control of the daily work. A partner supplies the people.",
          "Picture a small accounting firm. It wins three new clients in one month. The firm needs two more bookkeepers for six months.",
          "Staff augmentation lets it add trained bookkeepers now. It does not have to hire full-time staff it may not need later.",
          "This model is also called team extension or contract staffing. It can cover one role or a whole project team.",
          "The business directs the work. The partner provides the worker.",
          "The extra worker may stay for a few weeks or many months. Some firms use this model for workforce scaling in a busy season.",
          "Others use it for project-based hiring. A short task may need a rare skill.",
          "This model is not the same as handing off a whole department. Your manager sets the goals.",
          "Your manager checks the output and keeps the final call. The partner runs the search, checks skills, and often handles pay and contracts."
        ]
      },
      {
        "heading": "How staff augmentation works in practice",
        "paragraphs": [
          "The process starts with a clear task list. Write down the work, tools, hours, and skills each person needs. Your manager also names who can approve changes.",
          "Next, the partner looks for people who fit the role. It checks skills, hours, and past work. You can meet the top people before you choose.",
          "Then the worker joins your team for a set time. Your manager gives out tasks and checks the output. The partner tracks hours, pay, and contract terms.",
          "A clear handoff keeps the work moving. Your team can also use [talent sourcing support](https://offshoreresourcing.com/services/talent-sourcing-support) for the first step of the search.",
          "This service can prep candidates. Your managers still keep the final pick.",
          "The US Bureau of Labor Statistics says human resources specialists recruit, screen, and interview job applicants. It also says some firms hire outside firms for this work. That search work can fit inside a staff augmentation plan.",
          "Good plans also say who can change the scope. If the work grows, your manager should approve more hours or a new role. The partner should show the cost before any change starts."
        ]
      },
      {
        "heading": "Benefits for businesses seeking flexible workforce",
        "paragraphs": [
          "The first gain is speed. A partner already knows where to find people with the skills you need. That helps when a deadline is close and local hiring is slow.",
          "The next gain is flexibility. You can add people for a busy season.",
          "You can cut the team when the work ends. This makes workforce scaling easier to plan without overhiring.",
          "You can also reach new skills. A small firm may need one engineer or one designer for a short run. Project-based hiring lets it try a new service without a long promise.",
          "Your team also has less setup work. The partner often handles contracts, pay, and local rules.",
          "Ask for a clear list of each duty. Then no task is missed.",
          "Savings are not a sure thing. Fees, manager time, and training still cost money. Compare the full cost with a full-time hire before you choose."
        ]
      },
      {
        "heading": "Comparison with other staffing models",
        "paragraphs": [
          "Staff augmentation adds people to your team for a set time. You direct their daily work.",
          "Outsourcing gives a whole task or service to another firm. That firm then runs the work and the workers.",
          "A staffing agency tends to fill a full-time role. It finds and checks people.",
          "Then your firm hires them. Staff augmentation keeps the workers on a set term instead of a long-term hire.",
          "Freelance sites match you with single workers. They can work well for one short task.",
          "Staff augmentation often brings more support. That can include checks, contracts, and backup cover.",
          "Pick staff augmentation when your team needs control of the work. Pick outsourcing when the final result matters most. Pick a direct hire when the role will likely last for years."
        ]
      },
      {
        "heading": "Common use cases and industries",
        "paragraphs": [
          "Tech teams often use staff augmentation for a software launch. They may need two testers or one specialist for a short time. The new workers join the team and use its tools.",
          "Finance and accounting firms use it at tax time or a close. A few more bookkeepers can clear a backlog.",
          "The firm does not pay a full-year cost. It sets the rules and checks the numbers.",
          "Support teams use it when calls or tickets jump. A partner can add trained agents for a set time. The team lead still sets the tone and the quality bar.",
          "Marketing and design teams use project-based hiring for a campaign. They may need one writer, one editor, or one designer for a few weeks.",
          "The partner runs the search. The team keeps the final call.",
          "Health and operations teams also use this model for short work. Any role with clear tasks and a set time can work well. Roles with high trust or strict rules need a close look first."
        ]
      },
      {
        "heading": "Considerations for successful staff augmentation",
        "paragraphs": [
          "Start with a clear scope in writing. List the tasks, tools, hours, and output for each role. Name who can approve changes and who checks quality.",
          "Check who is the legal employer. The IRS says worker status turns on control and freedom. It looks at the work, the money, and the deal.",
          "The IRS also says a remote worker can be an employee if you control the details. Ask for legal advice for your country and setup before you sign.",
          "Give only the access each worker needs. Remove access when the term ends.",
          "Check the list each month. Then old accounts do not stay open.",
          "Plan the first week with care. Share examples, a short task list, and a named contact. Check early output and write down any fix.",
          "Keep the exit path clear. Ask how the partner handles a swap or leave.",
          "Ask about notice terms, fees, and data return. Then test the plan with a small first step."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How does staff augmentation differ from outsourcing?",
        "a": "Staff augmentation adds people to your team, and you direct their daily work. Outsourcing hands a task or service to another firm that runs the work."
      },
      {
        "q": "Who manages augmented workers?",
        "a": "Your manager sets tasks, goals, and quality checks each day. The partner may handle the contract, pay, and hours. The deal should name each duty so no one guesses."
      },
      {
        "q": "What should a staff augmentation contract include?",
        "a": "Name the legal employer, pay, hours, and manager. Add rules for access, data, leave, and swaps. Keep fees, notice terms, and exit terms clear."
      },
      {
        "q": "How do we check quality?",
        "a": "Write a short score card with the main outputs and checks. Check samples in the first week and then at a set time. Fix vague steps before you add more work or people."
      }
    ],
    "sources": [
      {
        "name": "U.S. Bureau of Labor Statistics. Human Resources Specialists.",
        "url": "https://www.bls.gov/ooh/business-and-financial/human-resources-specialists.htm"
      },
      {
        "name": "Internal Revenue Service. Independent contractor (self-employed) or employee?",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee"
      },
      {
        "name": "U.S. Small Business Administration. Manage your business.",
        "url": "https://www.sba.gov/business-guide/manage-your-business"
      }
    ]
  },
  "offshore-staffing-agency": {
    "articleType": "sheet-blog",
    "takeaways": [
      "It can find, check, and onboard workers abroad.",
      "Oil and gas roles need safety and site proof.",
      "Keep hiring calls with your managers."
    ],
    "sections": [
      {
        "heading": "The short answer",
        "paragraphs": [
          "An offshore staffing agency helps a firm hire abroad. It finds people and checks their skills. It also guides the hiring steps.",
          "The agency can run pay and contracts too. It may also handle local labor rules. That setup depends on the country and the deal.",
          "Check who employs the worker and who pays the taxes. Your team still makes the final call."
        ]
      },
      {
        "heading": "Role of offshore staffing agencies in talent acquisition",
        "paragraphs": [
          "A staffing agency sits between your firm and the worker. It learns the role and finds people. It runs the first checks too.",
          "The agency may write the job post and screen resumes. It may run interviews and check references. Some agencies only advise, while others employ the worker.",
          "The US Bureau of Labor Statistics covers HR work. It says HR staff recruit and screen people. The page also says some firms use outside hiring firms.",
          "That is one way an offshore staffing agency joins the process. Your manager should keep the final pick and pay range. Set clear handoff steps for each stage.",
          "Your manager should also set the start date. The agency should show its steps and records at each stage.",
          "Your team can also use [talent sourcing support](https://offshoreresourcing.com/services/talent-sourcing-support). This service handles routine hiring work. It can sit beside a staffing agency.",
          "It can own part of the search work too. Either path needs a clear task list and named owners."
        ]
      },
      {
        "heading": "Specialization in oil and gas industry recruitment",
        "paragraphs": [
          "Oil and gas work has strict safety rules. A worker may need site training and a valid card. Proof of past field work also helps.",
          "A good recruiter knows the common jobs. These include engineers, maintenance techs, and safety leads. The recruiter can ask about tools, shifts, and site rules.",
          "Offshore roles can need travel and shift checks. The agency should check the worker can meet the schedule. It should also check health and safety steps.",
          "Your own safety lead still sets the rules. The agency should not claim a hire is site ready. It should gather proof for your team.",
          "A good desk also tracks the local talent pool. It knows which skills are scarce and what pay bands are common.",
          "Ask the agency to show its sources and name its limits. That keeps the short list honest."
        ]
      },
      {
        "heading": "Executive search strategies for offshore staffing",
        "paragraphs": [
          "Executive search fills senior or hard-to-fill roles. These hires can change a team or budget. The search often stays private at first.",
          "The agency maps likely people first. It may look at rival firms and past projects. Then it calls people who fit the role.",
          "Your leaders should agree on the must-have skills first. They should name who can approve pay and title. Without that rule, talks can stall.",
          "Keep the process fair and clear. Use the same checks for each person. Record why each person moves ahead or drops out.",
          "A search can fail if the brief is vague. Write down the first-year goals and team size. List the hard limits too.",
          "A short brief helps the agency sort better. Ask for a short list with notes. Ask why each person fits."
        ]
      },
      {
        "heading": "Regional focus: Houston and Lafayette markets",
        "paragraphs": [
          "Houston is a major hub for energy work. The Greater Houston Partnership calls it the energy capital of the world. Its energy page counts 14 Fortune 500 energy firm bases.",
          "The page also counts over 4,200 energy and tech firms. That dense cluster holds many engineers and analysts. It also means strong demand for senior staff.",
          "An offshore staffing agency can widen the search. That search can go past the local market. Lafayette sits in Louisiana's oil and gas service zone.",
          "A local hiring page calls it a base for offshore work. It also names drilling and field work. The page lists ops, maintenance, engineering, safety, and project roles.",
          "Houston and Lafayette share a Gulf Coast focus. They differ in scale and field mix. Office and field work also vary.",
          "A recruiter should know local rules, pay norms, and commutes. Ask how the agency checks site access and travel. List the office and field split for each role."
        ]
      },
      {
        "heading": "Benefits of using offshore staffing agencies",
        "paragraphs": [
          "An offshore staffing agency can cut first-check time. It can reach workers in new markets. That helps when local pay or supply is tight.",
          "The agency can run contracts, pay, and local labor rules. This can cut setup work for your firm. You still need a clear deal that names each duty.",
          "Some agencies run a trial or offer a swap rule. Ask for the exact terms in writing. A clear rule can help if a hire leaves.",
          "A team can add skills abroad without a local office. This can cover a shift or a project need. It also widens your managers' view of talent.",
          "There are limits to the savings. Fees, manager time, and setup costs still count. Compare the full cost with your in-house plan.",
          "Do this before you sign. Ask the agency to show each fee and explain how it handles a failed hire."
        ]
      },
      {
        "heading": "Challenges and best practices",
        "paragraphs": [
          "The first risk is unclear control. A staffing agency may employ the worker. Your team may still set daily tasks.",
          "Without a clear rule, both sides may guess. Write down who sets tasks and hours. Name who can change the plan.",
          "The IRS says worker status turns on control and freedom. It looks at the work, money, and deal.",
          "It says a remote worker can be an employee. That applies if the firm controls the work.",
          "Another risk is weak data access. A worker abroad may need tools to do the job. Get advice on the rules for your country and setup.",
          "Give only the access the work needs. Remove access when the job ends. Check the access list each month.",
          "The third risk is poor handoffs. A new hire can start with no task list. There may be no owner or check step.",
          "Write a first-week plan and check first outputs. Use a short scorecard to track quality, speed, and errors. Review it with the agency each week.",
          "Fix the process before you add tasks or people. Keep a backup plan for leave and exits. Name a second person for key tasks.",
          "Save files where your team can reach them. Keep notes in the same shared place. Tell the agency where those files live."
        ]
      },
      {
        "heading": "Example: offshore staffing agency success story in oil and gas sector",
        "paragraphs": [
          "Take a made-up example. It is not a real client story. The numbers only show how the steps work.",
          "A Houston energy firm needed two field safety leads. The roles needed Gulf Coast site checks and a fall start. The safety manager set the permits and training rules.",
          "An offshore staffing agency mapped nearby service firms. It checked 40 people for permits and site history. It sent 6 people to the firm for talks.",
          "The firm hired one worker. It kept the second role open. The agency shared notes and a clear pay range.",
          "The safety manager still made the final call. The firm saved first-stage check time. It also learned its pay range was low for one site.",
          "This is only an example. It does not show real results. It is not a promise of savings."
        ]
      }
    ],
    "faqs": [
      {
        "q": "What does an offshore staffing agency do?",
        "a": "It finds and checks workers abroad. It may also run contracts and pay. Your team owns the final hire."
      },
      {
        "q": "How do I check an agency's oil and gas experience?",
        "a": "Ask for the roles it filled. Ask about the safety checks it runs. Speak to a safety lead who used it."
      },
      {
        "q": "Who controls an offshore worker?",
        "a": "It depends on the deal and the real work. The IRS treats control as a key test. Get local advice before you set tasks."
      },
      {
        "q": "What should a contract include?",
        "a": "Name the employer, pay, hours, and manager. Add rules for access, data, leave, and swaps. Keep the fee and exit terms clear."
      }
    ],
    "sources": [
      {
        "name": "U.S. Bureau of Labor Statistics. Human Resources Specialists.",
        "url": "https://www.bls.gov/ooh/business-and-financial/human-resources-specialists.htm"
      },
      {
        "name": "Internal Revenue Service. Independent contractor or employee.",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee"
      },
      {
        "name": "Greater Houston Partnership. Energy.",
        "url": "https://www.houston.org/why-houston/industries/energy"
      },
      {
        "name": "Top Quality Recruitment. Oil and Gas Recruitment in Lafayette.",
        "url": "https://www.topqualityrecruitment.com/oil-and-gas-recruiters/la/lafayette"
      }
    ]
  },
  "offshore-resourcing-provider-questions": {
    "takeaways": [
      "Ask who owns quality before you ask about terms.",
      "Get the replacement rule in writing before the first start date.",
      "Treat tool access, customer data, and approval limits as part of the role, not as setup after hiring."
    ],
    "sections": [
      {
        "heading": "Start with the work, then ask who manages it",
        "paragraphs": [
          "A provider can send resumes fast and still leave you with a messy hire. Start with the work list, not a job title copied from another company.",
          "Ask which tasks are safe for a Filipino staff member on day one, which tasks need owner approval, and who checks the first two weeks of output. A vague answer usually means you will have to build the management plan after hiring."
        ]
      },
      {
        "heading": "Ask for the real quality loop",
        "paragraphs": [
          "Quality checks should be simple and visible. Ask who reviews the work, how often they review it, and where they record a missed step.",
          "Customer support may use ticket samples and response checks, while admin work may use inbox rules and a daily done list. Finance support also needs written approval limits and restricted account access."
        ]
      },
      {
        "heading": "Check replacement coverage before you need it",
        "paragraphs": [
          "A hire can be the wrong fit even after careful screening. Ask how replacement works, how long the search may take, and who keeps the role moving during the change.",
          "Your notes, instructions, and account access should have a named owner throughout the handoff. A written replacement rule is more useful than a promise that the provider will handle it."
        ]
      }
    ],
    "comparison": [
      {
        "topic": "Screening",
        "weak": "\"We have many candidates.\"",
        "strong": "\"Here is how we screen for this role, schedule, and tool stack.\""
      },
      {
        "topic": "Quality",
        "weak": "\"You can manage them directly.\"",
        "strong": "\"Here is the weekly scorecard and escalation path.\""
      },
      {
        "topic": "Access",
        "weak": "\"Give them the tools they need.\"",
        "strong": "\"Start with limited permissions and named approval rules.\""
      },
      {
        "topic": "Replacement",
        "weak": "\"We can replace if needed.\"",
        "strong": "\"This is the replacement window and handoff process.\""
      }
    ],
    "quoteScript": "\"Before we choose a person, can you show me the first two weeks of management? I want to see the scorecard, access limits, replacement rule, and who reviews the work if quality slips.\"",
    "sources": [
      {
        "name": "NIST Cybersecurity Framework 2.0",
        "url": "https://www.nist.gov/cyberframework",
        "note": "Useful for access, identity, and risk conversations when offshore staff need business systems."
      },
      {
        "name": "FTC Safeguards Rule guidance",
        "url": "https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know",
        "note": "A plain reminder that some customer and financial data needs written safeguards, not casual sharing."
      },
      {
        "name": "Microsoft identity security best practices",
        "url": "https://learn.microsoft.com/en-us/security/zero-trust/deploy/identity",
        "note": "Helpful background for least-privilege access and account controls."
      }
    ],
    "faqs": [
      {
        "q": "Should I ask about terms first?",
        "a": "Ask about scope and management first. Commercial terms only make sense after the provider knows the role, hours, tools, and quality checks."
      },
      {
        "q": "What is a red flag in an offshore provider call?",
        "a": "A provider who cannot explain screening, replacement, access controls, or who checks quality during the first two weeks is a risk."
      },
      {
        "q": "Do I need SOPs before hiring?",
        "a": "You do not need a perfect manual. You do need examples, approval rules, and a short list of tasks for the first week."
      }
    ]
  }
};

export const guideBasics = {
  "offshore-resourcing-planning": {
    "answer": "Write the role around work that already exists. List the tasks, the tools used, the hours that need coverage, and the decisions that stay with your team. A provider can screen more accurately when those details are settled first.",
    "prepare": [
      "Five to ten tasks the person will handle often",
      "Examples of finished work",
      "Required hours and overlap",
      "Tools and access limits"
    ],
    "checks": [
      "Who owns the result?",
      "What needs approval?",
      "How will the first week be reviewed?",
      "What would make this role a poor fit?"
    ]
  },
  "offshore-resourcing-tasks-to-outsource": {
    "answer": "Begin with work that repeats and is easy to check. Inbox sorting, record updates, routine ticket replies, and report preparation are usually safer starting points than work that depends on judgment or money decisions.",
    "prepare": [
      "A real example of the task",
      "A short list of steps",
      "The expected finish time",
      "A rule for unusual cases"
    ],
    "checks": [
      "Can a new person learn this from examples?",
      "Can a manager check the result quickly?",
      "Does the task involve payments or private data?",
      "Who handles exceptions?"
    ]
  },
  "offshore-resourcing-onboarding-checklist": {
    "answer": "Keep the first week small. Give access only to the tools needed for the first tasks, review sample work early, and write down where the staff member must stop and ask for help.",
    "prepare": [
      "Accounts with limited permissions",
      "Two or three sample tasks",
      "A daily check-in time",
      "Named contacts for questions"
    ],
    "checks": [
      "Can the person find the current instructions?",
      "Are approval limits written down?",
      "Is completed work easy to see?",
      "When will access and quality be reviewed?"
    ]
  }
};

export const staffingOffer = {
  partner: 'a staffing partner',
  promise: 'Get an offshore staffing plan based on the work you need handled.',
  fit: [
    'business owners who need remote staff but do not want to screen candidates alone',
    'teams that want backup coverage and a clear person to contact when work slips',
    'companies hiring for admin, operations, customer support, calls, bookkeeping, development, or marketing work',
  ],
  included: [
    'a role planning call that turns your task list into a clear staffing scope',
    'candidate matching based on skills, schedule, tools, and communication needs',
    'help setting up instructions, scorecards, reporting, and safe tool access',
    'a clear contact for quality, attendance, and replacement questions',
  ],
  proof: [
    'task scope agreed before hiring',
    'a set time for weekly reporting',
    'named owners for approvals and escalations',
    'a written handoff for tools, instructions, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'Turn the task list into one role with clear tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Match the staff', body: 'Compare candidates against the work, schedule, communication needs, and skill level.' },
  { step: '3', title: 'Start small', body: 'Use sample work, limited access, and daily checks while the person learns the role.' },
  { step: '4', title: 'Add work carefully', body: 'Hand over more tasks only after the first ones are accurate and easy to review.' },
] as const;

export const staffingFitNote = 'The right setup depends on the work, hours, tools, and level of manager support. Share those details so the follow-up team can point you toward a sensible fit.';


export const researchPosts: Array<{ slug: string; title: string; excerpt: string; body: string[] }> = [];
