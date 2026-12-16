export const handoffExamples: Record<string, {
  title: string;
  body: string;
  output: string;
  question: string;
  answer: string;
  cta: string;
}> = {
  'offshore-payroll-support': {
    title: 'Hand off the pay run with its open decisions visible',
    body: 'At the close of the input window, two teams have approved all their time records and a third still has an open correction. The coordinator prepares the approved records, marks the outstanding item with its source and owner, and shows the reviewer which totals exclude it. The payroll owner decides how to handle the correction before approving the run.',
    output: 'Provide the staged file version, control totals by pay group, the time of the last review, and a short list of held items with their next owners and due times.',
    question: 'Can the coordinator release payroll or payslips?',
    answer: 'The coordinator prepares and tracks the agreed records. Your authorized payroll team controls approval, payslip release, and payment.',
    cta: 'Discuss your payroll preparation workflow',
  },
  'talent-sourcing-support': {
    title: 'Keep a shortlist tied to the role brief',
    body: 'A recruiter opens a bilingual support requisition using two approved sourcing channels. The specialist attaches the channel, source date, and evidence for the recruiter’s stated criteria to each profile. A candidate with unclear schedule availability remains marked for review. The recruiter decides whether that profile should advance.',
    output: 'Hand over the shortlist, open requisitions, outreach or sourcing activity by approved channel, and the questions that need recruiter input. Include the agreed review date.',
    question: 'Can the sourcing criteria change mid-search?',
    answer: 'Yes, after your recruiter confirms the change. Record the revised criteria and date so earlier shortlist decisions can be understood and rechecked if needed.',
    cta: 'Scope a dedicated sourcing role',
  },
  'recruitment-administration': {
    title: 'Bring candidate scheduling and offer paperwork into one queue',
    body: 'An interview panel changes after the candidate has accepted a slot. The administrator confirms replacement availability, sends updated details from the approved template, and records the change in the applicant tracking system. After the hiring decision, the administrator prepares the paperwork checklist and routes it to HR.',
    output: 'Your recruiter receives a current applicant status, calendar history, missing feedback list, and onboarding handoff for candidates cleared by HR. Recruiters and hiring managers own evaluations and offers.',
    question: 'Who approves offer details?',
    answer: 'Your authorized HR owner approves the offer and any changes. The administrator can organize the approved documents and track completion without deciding terms.',
    cta: 'Review a recruitment administration queue',
  },
  'workforce-planning-support': {
    title: 'Show where a staffing projection needs an owner decision',
    body: 'A manager requests additional coverage before a new queue launches. The specialist checks approved staffing and open positions, records the requested shift and start window, and shows the difference between current headcount and the manager’s plan. Finance and HR review the variance before a sourcing request is opened.',
    output: 'Maintain a headcount and requisition tracker, the assumptions behind requested coverage, and a sourcing handoff only after the requisition owner confirms approval.',
    question: 'Can the role open a new position?',
    answer: 'The specialist can prepare a requisition and record the supporting assumptions. Your finance and HR owners set headcount and approve new positions.',
    cta: 'Discuss workforce planning support',
  },
  'performance-reporting': {
    title: 'Reconcile budgeted headcount with the monthly requisition report',
    body: 'The hiring system counts an accepted offer under a requisition that HR has not yet marked filled. The reporter shows the timing difference, links the source record, and separates confirmed starts from planned starts. The hiring and finance leads confirm whether the forecast should change.',
    output: 'Provide a monthly report with reporting cutoff, budgeted and actual headcount, open requisitions, documented variances, and who owns follow-up on each difference.',
    question: 'What happens when source systems disagree?',
    answer: 'Show which sources and cutoff dates produced the difference. Keep it visible as a variance until the named reporting reviewer confirms how it should be represented.',
    cta: 'Scope monthly headcount reporting',
  },
  'schedule-coordination': {
    title: 'Resolve a conflict without losing the original request',
    body: 'Two interview requests compete for the only available technical reviewer. The coordinator confirms which meetings can move, prepares replacement options in the relevant time zones, and asks the hiring lead to set priority. Both records show the confirmed time, next notification, and what changed.',
    output: 'Supply a current log of scheduled, changed, and pending events, together with the escalation owner and a guide the next coordinator can follow.',
    question: 'What can the coordinator move independently?',
    answer: 'Routine moves can follow your written availability and priority rules. The coordinator routes competing commitments or changes outside those rules to the designated owner.',
    cta: 'Review your scheduling queue',
  },
  'compliance-document-administration': {
    title: 'Make an incomplete candidate file visible before onboarding',
    body: 'A new hire’s document checklist shows a missing acknowledgment and two items awaiting legal review. The administrator records checklist statuses in the approved system and sends the case to HR with restricted links and a deadline. The hiring team sees the administrative hold without receiving unnecessary document details.',
    output: 'Your HR owner gets an indexed file record, status tracker, and exception log with reviewer and due date. Authorized staff make verification, eligibility, and clearance decisions under your procedures.',
    question: 'Where do identity and screening records go?',
    answer: 'Keep the records in your approved access-controlled system. Shared trackers show the status and assigned reviewer while preserving access restrictions.',
    cta: 'Discuss documentation support and handoffs',
  },
};
