// Per-certification page content for the Provant cert pages: lab lists, FAQ,
// page title and description. Moved here from the five legacy *LabsPage.jsx
// files so one template (ProvantCertPage) can render every cert. Prices are
// never literals: FAQ answers read them from the catalogue.
import { priceOf, savingOf, lookup, formatPrice, CONTENT, EXAM_FORMAT, hasExamMode } from '@/lib/catalogue';

// The line search engines and link previews show for a cert page. It is separate from
// the page's opening paragraph (description) so the partner claim can appear in search
// without sitting above a buy button. The claim is always in the same sentence as the
// not-official wording, and after it, so a shortened snippet can never show the claim
// alone (canon brand.partner_status, lab pages). Kept under 155 characters.
const searchLine = (lead) => `${lead} Independent practice, not official CompTIA content, from an authorised CompTIA training partner.`;

// The practice answers that open a cert page's FAQ (Growth chat, 1-Jan-2027): people ask
// for practice exams, practice questions and PBQ practice, so the page answers in those
// words. Figures and prices come from the catalogue. A practice exam is described in
// numbers only where the cert's sitting is listed in EXAM_FORMAT, the same test the mock
// exam block uses; elsewhere the answer says only what the Exam Engine holds today.
// free: the free taster labs in a few words each (one or two), or leave out where a cert has none.
function practiceFaqs({ key, short, code, free }) {
  const mock = hasExamMode(key) ? EXAM_FORMAT[key] : null;
  const pool = CONTENT[key];
  const price = formatPrice(priceOf(`${key}_exam`));
  const out = [];
  if (mock) {
    out.push({
      q: `Is there a ${short} ${code} practice exam?`,
      a: `Yes. The Exam Engine (${price}) has two modes. Exam Mode is a timed practice exam in the exam's own format: ${mock.labs} hands-on labs, then ${mock.mcqs} multiple-choice questions, on one ${mock.minutes}-minute clock, with a score out of 900 and ${mock.pass} to pass. Each sitting draws a different set from ${pool.mcqExam.toLocaleString('en-GB')} exam-only questions and ${pool.pbqExam} exam-only labs, and the report shows your three weakest domains. Study Mode is untimed practice questions with full reasoning. The practice exams are independently written by Provant and are not official CompTIA exam content, and the score is our estimate.`,
    });
  } else {
    out.push({
      q: `Are there ${short} practice questions as well as labs?`,
      a: hasExamMode(key)
        ? `Yes. The Exam Engine (${price}) has Study Mode, which is untimed practice questions with full reasoning, and a timed Exam Mode that mixes labs and questions. The questions are independently written by Provant and are not official CompTIA exam content.`
        : `Yes. The Exam Engine (${price}) has Study Mode: untimed practice questions with full reasoning. Timed Exam Mode for ${short} is still being authored and unlocks on your account when it ships. The questions are independently written by Provant and are not official CompTIA exam content.`,
    });
  }
  out.push({
    q: `How do I practise ${short} performance-based questions (PBQs)?`,
    a: `By doing them. Each lab on this page is PBQ practice: a simulated system with a brief, a fault to find and a scoring checklist, mapped to ${code} objectives. There are ${pool.sellableLabs} labs across two packs${mock ? `, and every practice exam in the Exam Engine opens with ${mock.labs} more` : ''}. For what a PBQ is and how it is scored, see our explainer: What is a CompTIA PBQ? at /what-is-a-comptia-pbq.`,
  });
  if (free && free.length) {
    const one = free.length === 1;
    out.push({
      q: `Can I try ${short} practice labs for free?`,
      a: `Yes. ${one ? 'One taster lab is' : 'Two taster labs are'} free: ${free.join(' and ')}. Open ${one ? 'it' : 'either'} from the lab list on this page and create a free Provant Learn account to start it. No card is needed.`,
    });
  }
  return out;
}

const secplus = (() => {
  const PACK1_LABS = [
    { num: 'F', title: 'Firewall policy audit: remote access',                                       diff: 'Easy',         obj: '4.5',                          tool: 'Firewall console', free: true, learnPath: '/pbq-lab/comptia-security-plus/lab/bd52d4ae-b8fa-49a8-b8c3-6d6b13fe720a' },
    { num: 'F', title: 'SSH hardening: daemon configuration review',                                 diff: 'Easy',         obj: '4.1',                          tool: 'Linux CLI', free: true, learnPath: '/pbq-lab/comptia-security-plus/lab/2e5a8b1f-3c4d-4f6a-9b7c-1d2e3f4a5b6c' },
    { num: 1, title: 'Firewall rule misconfiguration',                                           diff: 'Easy',         time: 8,  obj: '1.1 / 3.2',       tool: 'Linux CLI' },
    { num: 2, title: 'Sensitive file permission misconfiguration',                               diff: 'Easy',         time: 8,  obj: '1.1 / 3.3',       tool: 'Linux CLI' },
    { num: 3, title: 'Insecure legacy services: Telnet and FTP exposure',                       diff: 'Intermediate', time: 30, obj: '1.1 / 3.2',       tool: 'Linux CLI' },
    { num: 4, title: 'Privilege escalation and audit failure: two-server remediation',          diff: 'Hard',         time: 35, obj: '1.1 / 4.1',       tool: 'Linux CLI' },
    { num: 5, title: 'Post-pentest remediation: firewall, web process, and database exposure',  diff: 'Expert',       time: 40, obj: '1.1 / 3.2 / 4.1', tool: 'Linux CLI' },
  ];
  const PACK2_LABS = [
    { num: 1, title: 'Unauthorised service account — privilege audit and remediation',                              diff: 'Easy',         time: 10, obj: '4.4 / 4.6',       tool: 'Linux CLI' },
    { num: 2, title: 'Stale user account lockdown — offboarded employee access audit',                             diff: 'Easy',         time: 10, obj: '4.6 / 4.9',       tool: 'Linux CLI' },
    { num: 3, title: 'MFA enforcement — TOTP on production bastion SSH',                                           diff: 'Intermediate', time: 20, obj: '4.1 / 4.6 / 4.9', tool: 'Linux CLI' },
    { num: 4, title: 'Firewall policy audit and remediation',                                                      diff: 'Hard',         time: 25, obj: '4.4 / 4.5',       tool: 'Firewall console' },
    { num: 5, title: 'Certificate authority compromise — full PKI rotation and trust chain re-establishment',      diff: 'Expert',       time: 40, obj: '1.4 / 3.9 / 4.1', tool: 'Linux CLI' },
  ];
  // Figures in the practice answers come from the catalogue, so they cannot drift from the page.
  const MOCK = EXAM_FORMAT.secplus;
  const POOL = CONTENT.secplus;
  const FREE_LABS = PACK1_LABS.filter((l) => l.free).length;
  const FAQ = [
    {
      q: 'Is there a Security+ SY0-701 practice exam?',
      a: `Yes. The Exam Engine (${formatPrice(priceOf('secplus_exam'))}) has two modes. Exam Mode is a timed practice exam in the exam's own format: ${MOCK.labs} hands-on labs, then ${MOCK.mcqs} multiple-choice questions, on one ${MOCK.minutes}-minute clock, with a score out of 900 and ${MOCK.pass} to pass. Each sitting draws a different set from ${POOL.mcqExam.toLocaleString('en-GB')} exam-only questions and ${POOL.pbqExam} exam-only labs, and the report shows your three weakest domains. Study Mode is untimed practice questions with full reasoning. The practice exams are independently written by Provant and are not official CompTIA exam content, and the score is our estimate.`,
    },
    {
      q: 'How do I practise Security+ performance-based questions (PBQs)?',
      a: `By doing them. Each lab on this page is PBQ practice: a simulated system with a brief, a fault to find and a scoring checklist, mapped to SY0-701 objectives. There are ${POOL.sellableLabs} labs across two packs, and every practice exam in the Exam Engine opens with ${MOCK.labs} more. For what a PBQ is and how it is scored, see our explainer: What is a CompTIA PBQ? at /what-is-a-comptia-pbq.`,
    },
    {
      q: 'Can I try Security+ practice labs for free?',
      a: `Yes. ${FREE_LABS === 2 ? 'Two' : FREE_LABS} taster labs are free: a firewall policy audit and an SSH hardening review. Open either from the lab list on this page and create a free Provant Learn account to start it. No card is needed.`,
    },
    {
      q: 'How realistic is the Linux environment in the labs?',
      a: "A representative Linux environment — not a click-through simulator, but also not a containerised Linux VM. The Foundation Labs put you in a Linux-style CLI where you type ss -tlnp, ls /etc/ssh/, grep PermitRootLogin and other diagnostic commands, get realistic output, and make configuration changes that affect the lab state. The available commands panel guides what's possible in each scenario, but you type every command yourself.",
    },
    {
      q: 'Is Provant Learn endorsed by CompTIA?',
      a: 'Provant is a CompTIA Authorised Partner, which is a formal commercial relationship. The labs themselves are not officially endorsed by CompTIA — no third-party prep platform is. Every lab is mapped to specific SY0-701 exam objectives, but CompTIA does not certify or review external lab content.',
    },
    {
      q: "What's the difference between Foundation Labs and Advanced Labs?",
      a: `Foundation Labs is the ${formatPrice(priceOf('secplus_pack'))} entry pack — five Linux CLI scenarios covering firewall rule misconfiguration, file permission auditing, insecure legacy services (Telnet/FTP), privilege escalation triage, and post-pentest remediation. Advanced Labs is the ${formatPrice(priceOf('secplus_pack_2'))} second pack and adds a firewall policy console for auditing rules, plus identity management labs covering service account auditing, MFA enforcement on bastion SSH, stale account lockdown, and a full PKI rotation. Complete (${formatPrice(priceOf('secplus_complete'))}) is both packs together at a ${formatPrice(savingOf('secplus_complete'))} discount. All packs are one-time purchases with lifetime access from your purchase date and unlimited retries on every lab.`,
    },
    {
      q: 'Are these labs enough on their own to pass Security+?',
      a: `For most people, no. The labs build the practical PBQ skill the exam tests, but you also need to study the theory that drives the multiple-choice section. We'd typically recommend pairing Provant Learn Security+ Labs with a strong MCQ resource — either the Provant Learn Exam Engine (which bundles MCQ Study Mode and timed mock exams in one product) or a third-party question bank. The Exam Prep Bundle at ${formatPrice(priceOf('secplus_prep_bundle'))} packages the labs and Exam Engine together at a ${formatPrice(savingOf('secplus_prep_bundle'))} saving.`,
    },
    {
      q: 'Will Provant Learn guarantee I pass Security+?',
      a: 'No. Any prep platform claiming to guarantee a pass is overstating what it can do. Passing depends on you, the time you put into your study, and how the exam goes on the day. What Provant Learn gives you is the practical CLI and firewall-audit practice the exam tests for — not a guarantee. (For more on what PBQs are and how to prepare for them, see our explainer: What is a CompTIA PBQ? at /what-is-a-comptia-pbq.)',
    },
    {
      q: 'What if a lab breaks or I have a question?',
      a: 'Email the Provant Learn Support Team at support@provant.co.uk. Lab issues are usually fixed within a working day. We can also help with general platform and study questions.',
    },
    {
      q: 'Can I get a refund?',
      a: "If you've bought a pack but haven't accessed any lab yet, email support@provant.co.uk within 14 days and we'll issue a full refund. Once you've started any lab, the pack counts as performance-begun digital content under UK consumer law and the 14-day right of withdrawal lapses — but your statutory rights under the Consumer Rights Act 2015 still apply if a lab is faulty or not as described. Full terms in our Terms of Service.",
    },
    {
      q: 'How does Provant Learn fit alongside other Security+ prep tools?',
      a: 'Different categories of prep complement each other. Video-led courses build conceptual understanding. Multiple-choice question banks test written-question recall and timing. Click-through simulators give you exam-format familiarity. Provant Learn fits in the practical-CLI / hands-on category — typing commands in a Linux shell, auditing firewall policies in a visual interface, working through hardening and remediation scenarios. Many learners use a video course for theory, a question bank for MCQ drilling, and Provant Learn for the PBQ practice — they cover different parts of the prep stack.',
    },
  ];
  return {
    pack1Labs: PACK1_LABS,
    pack2Labs: PACK2_LABS,
    faq: FAQ,
    title: 'CompTIA Security+ SY0-701 Practice Exam and PBQ Labs | Provant Learn',
    // No partner claim here: this line is the page's opening paragraph and its product
    // description. The claim is in searchDescription, paired with the not-official wording.
    description: `Security+ SY0-701 practice: ${POOL.sellableLabs} hands-on PBQ labs, a timed practice exam scored out of 900, and study questions with full reasoning. ${FREE_LABS === 2 ? 'Two' : FREE_LABS} labs are free to try. One-off payment, lifetime access.`,
    searchDescription: searchLine('Security+ SY0-701 practice exam and PBQ labs.'),
  };
})();

const netplus = (() => {
  const PACK1_LABS = [
    { num: 'F', title: 'Port down — finance workstation offline',                                 diff: 'Easy',         obj: '5.2',                          tool: 'Live topology', free: true, learnPath: '/pbq-lab/comptia-network-plus/lab/7290f083-9e6f-4947-a032-a817eb518a8a' },
    { num: 'F', title: 'Workstation connectivity fault triage',                                   diff: 'Easy',         obj: '5.3',                          tool: 'Connectivity board', free: true, learnPath: '/pbq-lab/comptia-network-plus/lab/7951a1a5-0d23-4ed9-a18c-29c62f1edd91' },
    { num: 1, title: 'DNS server misconfiguration',                                                diff: 'Easy',         time: 8,  obj: '1.6 / 5.3 / 5.5',             tool: 'Cisco IOS' },
    { num: 2, title: 'Default gateway fault diagnosis',                                           diff: 'Easy',         time: 8,  obj: '1.4 / 5.3',                    tool: 'Cisco IOS' },
    { num: 3, title: 'DMZ configuration and ACL troubleshooting',                                diff: 'Intermediate', time: 30, obj: '3.5 / 2.4 / 3.2',              tool: 'Live topology' },
    { num: 4, title: 'Dual ACL fault — multi-VLAN routing failure',                             diff: 'Hard',         time: 30, obj: '3.5 / 2.4 / 5.1',              tool: 'Live topology' },
    { num: 5, title: 'Enterprise multi-fault: VLAN trunk, ACL and static route recovery',       diff: 'Expert',       time: 25, obj: '1.4 / 2.3 / 2.4 / 3.5',        tool: 'Live topology' },
  ];
  const PACK2_LABS = [
    { num: 1, title: 'DHCP scope exhaustion — lease pool troubleshooting',        diff: 'Easy',         time: 10, obj: '2.2 / 3.1',             tool: 'Cisco IOS' },
    { num: 2, title: 'Port security violation — MAC binding recovery',            diff: 'Easy',         time: 10, obj: '2.3 / 4.3 / 5.5',       tool: 'Cisco IOS' },
    { num: 3, title: 'VLAN trunk misconfiguration — finance network isolation',   diff: 'Intermediate', time: 25, obj: '2.3 / 5.3',             tool: 'Live topology' },
    { num: 4, title: 'Asymmetric routing investigation via packet capture',       diff: 'Hard',         time: 15, obj: '2.3 / 5.4 / 5.5',       tool: 'Packet capture' },
    { num: 5, title: 'SNMP multi-site bandwidth and interface fault triage',      diff: 'Expert',       time: 20, obj: '2.1 / 3.2 / 5.4 / 5.5', tool: 'Network monitor' },
  ];
  const FAQ = [
    ...practiceFaqs({ key: 'netplus', short: 'Network+', code: 'N10-009', free: ['a switch port fault', 'a workstation connectivity triage'] }),
    {
      q: 'How realistic is the Cisco IOS environment in the labs?',
      a: "A representative Cisco IOS environment — not a click-through simulator, but also not Cisco's actual licensed IOS firmware. The Foundation Labs put you in an IOS-style CLI where you type show running-config, show vlan brief, show interfaces trunk and other diagnostic commands, get realistic output, and make configuration changes that affect the lab state. The available commands panel guides what's possible in each scenario, but you type every command yourself.",
    },
    {
      q: 'Is Provant Learn endorsed by CompTIA?',
      a: 'Provant is a CompTIA Authorised Partner, which is a formal commercial relationship. The labs themselves are not officially endorsed by CompTIA — no third-party prep platform is. Every lab is mapped to specific N10-009 exam objectives, but CompTIA does not certify or review external lab content.',
    },
    {
      q: "What's the difference between Foundation Labs and Advanced Labs?",
      a: `Foundation Labs is the ${formatPrice(priceOf('netplus_pack'))} entry pack — five Cisco IOS scenarios covering DNS misconfiguration, default gateway faults, DMZ ACL troubleshooting, dual-VLAN routing, and an enterprise multi-fault recovery. Advanced Labs is the ${formatPrice(priceOf('netplus_pack_2'))} second pack and adds three tools beyond the command line: a live network topology, packet capture and a multi-site network monitor. Complete (${formatPrice(priceOf('netplus_complete'))}) is both packs together at a ${formatPrice(savingOf('netplus_complete'))} discount. All packs are one-time purchases with lifetime access from your purchase date and unlimited retries on every lab.`,
    },
    {
      q: 'Are these labs enough on their own to pass Network+?',
      a: `For most people, no. The labs build the practical PBQ skill the exam tests, but you also need to study the theory that drives the multiple-choice section. We'd typically recommend pairing Provant Learn Network+ Labs with a strong MCQ resource — either the Provant Learn Exam Engine (which bundles MCQ Study Mode and timed mock exams in one product) or a third-party tool like Boson ExSim. The Exam Prep Bundle at ${formatPrice(priceOf('netplus_prep_bundle'))} packages the labs and Exam Engine together at a ${formatPrice(savingOf('netplus_prep_bundle'))} saving.`,
    },
    {
      q: 'Will Provant Learn guarantee I pass Network+?',
      a: 'No. Any prep platform claiming to guarantee a pass is overstating what it can do. Passing depends on you, the time you put into your study, and how the exam goes on the day. What Provant Learn gives you is the realistic CLI practice the exam tests for — not a guarantee. (For more on what PBQs are and how to prepare for them, see our explainer: What is a CompTIA PBQ? at /what-is-a-comptia-pbq.)',
    },
    {
      q: 'What if a lab breaks or I have a question?',
      a: 'Email the Provant Learn Support Team at support@provant.co.uk. Lab issues are usually fixed within a working day. We can also help with general platform and study questions.',
    },
    {
      q: 'Can I get a refund?',
      a: "If you've bought a pack but haven't accessed any lab yet, email support@provant.co.uk within 14 days and we'll issue a full refund. Once you've started any lab, the pack counts as performance-begun digital content under UK consumer law and the 14-day right of withdrawal lapses — but your statutory rights under the Consumer Rights Act 2015 still apply if a lab is faulty or not as described. Full terms in our Terms of Service.",
    },
    {
      q: 'How does Provant Learn fit alongside other Network+ prep tools?',
      a: 'Different categories of prep complement each other. Video-led courses build conceptual understanding. Multiple-choice question banks test written-question recall and timing. Click-through simulators give you exam-format familiarity. Provant Learn fits in the practical-CLI / hands-on category — typing commands in a Cisco IOS-style switch or router terminal, working through realistic network topology faults, reading packet captures, triaging multi-site SNMP alerts. Many learners use a video course for theory, a question bank for MCQ drilling, and Provant Learn for the PBQ practice — they cover different parts of the prep stack.',
    },
  ];
  return {
    pack1Labs: PACK1_LABS,
    pack2Labs: PACK2_LABS,
    faq: FAQ,
    title: 'CompTIA Network+ N10-009 Practice Exam and PBQ Labs | Provant Learn',
    description: `Network+ N10-009 practice: ${CONTENT.netplus.sellableLabs} hands-on PBQ labs, a timed practice exam scored out of 900, and study questions with full reasoning. Two labs are free to try. One-off payment, lifetime access.`,
    searchDescription: searchLine('Network+ N10-009 practice exam and PBQ labs.'),
  };
})();

const cysa = (() => {
  const PACK1_LABS = [
    { num: 'F', title: 'Account takeover: impossible travel sign-in triage', diff: 'Easy', obj: '1.0', tool: 'Identity console', free: true, learnPath: '/pbq-lab/comptia-cysa-plus/lab/91add5f5-7df8-47c7-836b-834885cc7978' },
    { num: 1, title: 'Suspicious process and outbound connection investigation', diff: 'Easy',         time: 10, obj: '1.2 / 1.3',             tool: 'Linux CLI' },
    { num: 2, title: 'Web application brute force investigation',                diff: 'Easy',         time: 10, obj: '1.2 / 1.3',             tool: 'Linux CLI' },
    { num: 3, title: 'SSH brute force investigation and containment',            diff: 'Intermediate', time: 20, obj: '1.2 / 1.3 / 3.2',       tool: 'CLI + SIEM' },
    { num: 4, title: 'Web shell compromise and lateral movement detection',      diff: 'Hard',         time: 30, obj: '1.2 / 1.3 / 3.1 / 3.2', tool: 'Linux CLI' },
    { num: 5, title: 'APT campaign — multi-stage threat hunt and firewall containment', diff: 'Expert', time: 40, obj: '1.2–1.4 / 2.4 / 3.1 / 3.2', tool: 'CLI + ACL' },
  ];
  const PACK2_LABS = [
    { num: 1, title: 'Malicious cron job — persistence investigation and removal',                     diff: 'Easy',         time: 10, obj: '1.2 / 2.2',             tool: 'Linux CLI' },
    { num: 2, title: 'Internal port scan detection and host containment',                              diff: 'Easy',         time: 10, obj: '1.2 / 1.3',             tool: 'Linux CLI' },
    { num: 3, title: 'SIEM log correlation and incident triage',                                       diff: 'Intermediate', time: 25, obj: '1.2 / 1.3 / 2.4',       tool: 'SIEM console' },
    { num: 4, title: 'Vulnerability assessment and remediation triage',                                diff: 'Hard',         time: 30, obj: '2.1 / 2.2 / 2.3 / 2.4', tool: 'Vulnerability scanner' },
    { num: 5, title: 'Credential harvesting and ransomware staging — multi-server eradication',       diff: 'Expert',       time: 25, obj: '1.2 / 1.4 / 2.2 / 3.3', tool: 'Linux CLI' },
  ];
  const FAQ = [
    ...practiceFaqs({ key: 'cysa', short: 'CySA+', code: 'CS0-004', free: ['an account takeover sign-in triage'] }),
    {
      q: 'How realistic is the CLI environment in the CySA+ labs?',
      a: "A representative Linux environment — not a click-through simulator, but also not a containerised Linux VM. The Foundation Labs put you in a Linux-style CLI where you type ps, netstat, grep, less and other diagnostic commands across log files and system state, get realistic output, and make containment decisions that affect the lab state. The available commands panel guides what's possible in each scenario, but you type every command yourself.",
    },
    {
      q: 'Is Provant Learn endorsed by CompTIA?',
      a: 'Provant is a CompTIA Authorised Partner, which is a formal commercial relationship. The labs themselves are not officially endorsed by CompTIA — no third-party prep platform is. Every lab is mapped to specific CS0-004 exam objectives, but CompTIA does not certify or review external lab content.',
    },
    {
      q: "What's the difference between Foundation Labs and Advanced Labs?",
      a: `Foundation Labs is the ${formatPrice(priceOf('cysa_pack'))} entry pack — five Linux CLI investigation scenarios covering suspicious process and outbound connection investigation, web application brute force, SSH brute force and containment, web shell compromise and lateral movement, and a multi-stage APT campaign threat hunt. Advanced Labs is the ${formatPrice(priceOf('cysa_pack_2'))} second pack and adds a SIEM console and a vulnerability scanner, plus cron persistence, port scan detection, SIEM log correlation, vulnerability assessment triage, and a credential harvesting and ransomware staging incident. Complete (${formatPrice(priceOf('cysa_complete'))}) is both packs together at a ${formatPrice(savingOf('cysa_complete'))} discount. All packs are one-time purchases with lifetime access from your purchase date and unlimited retries on every lab.`,
    },
    {
      q: 'Are these labs enough on their own to pass CySA+?',
      a: "For most people, no. The labs build the practical analyst PBQ skill the exam tests, but you also need to study the theory that drives the multiple-choice section. We'd typically recommend pairing Provant Learn CySA+ Labs with a strong MCQ resource — either the Provant Learn CySA+ Exam Engine, which is included in the Exam Prep Bundle, or a third-party question bank — to cover both the PBQ and MCQ halves of the exam.",
    },
    {
      q: 'Will Provant Learn guarantee I pass CySA+?',
      a: 'No. Any prep platform claiming to guarantee a pass is overstating what it can do. Passing depends on you, the time you put into your study, and how the exam goes on the day. What Provant Learn gives you is the hands-on analyst-workflow practice the exam tests for — not a guarantee.',
    },
    {
      q: 'What if a lab breaks or I have a question?',
      a: 'Email the Provant Learn Support Team at support@provant.co.uk. Lab issues are usually fixed within a working day. We can also help with general platform and study questions.',
    },
    {
      q: 'Can I get a refund?',
      a: "If you've bought a pack but haven't accessed any lab yet, email support@provant.co.uk within 14 days and we'll issue a full refund. Once you've started any lab, the pack counts as performance-begun digital content under UK consumer law and the 14-day right of withdrawal lapses — but your statutory rights under the Consumer Rights Act 2015 still apply if a lab is faulty or not as described. Full terms in our Terms of Service.",
    },
  ];
  return {
    pack1Labs: PACK1_LABS,
    pack2Labs: PACK2_LABS,
    faq: FAQ,
    title: 'CompTIA CySA+ CS0-004 PBQ Practice Labs | Provant Learn',
    description: `CySA+ CS0-004 practice: ${CONTENT.cysa.sellableLabs} hands-on PBQ labs covering CLI investigation, SIEM triage and vulnerability assessment, plus study questions with full reasoning. One lab is free to try. One-off payment, lifetime access.`,
    searchDescription: searchLine('CySA+ CS0-004 hands-on PBQ practice labs.'),
  };
})();

const aplus_core1 = (() => {
  const PACK1_LABS = [
    { num: 'F', title: 'Laptop hardware health triage', diff: 'Easy', obj: '5.0', tool: 'Hardware diagnostics', free: true, learnPath: '/pbq-lab/comptia-a-plus-core-1/lab/401fe7be-d883-4a50-9847-a6c187883a48' },
    { num: 1, title: 'Thermal throttling and fan-curve diagnosis',            diff: 'Easy',         time: 10, obj: '3.0 / 5.0', tool: 'Diagnostic workbench' },
    { num: 2, title: 'Mobile hotspot and eSIM provisioning triage',           diff: 'Intermediate', time: 12, obj: '1.0',       tool: 'Diagnostic workbench' },
    { num: 3, title: 'Printer fleet outage — driver, spooler and queue path', diff: 'Intermediate', time: 12, obj: '5.0',       tool: 'Diagnostic workbench' },
    { num: 4, title: 'Switch port, VLAN and uplink misconfiguration',         diff: 'Hard',         time: 15, obj: '2.0',       tool: 'Diagnostic workbench' },
    { num: 5, title: 'Two concurrent faults — multi-symptom isolation',       diff: 'Expert',       time: 25, obj: '5.0 / 3.0', tool: 'Diagnostic workbench' },
  ];
  const PACK2_LABS = [
    { num: 1, title: 'Office Wi-Fi channel and interference planning', diff: 'Easy',         time: 10, obj: '2.0',       tool: 'Diagnostic workbench' },
    { num: 2, title: 'UEFI boot order and Secure Boot recovery',       diff: 'Intermediate', time: 12, obj: '3.0',       tool: 'Diagnostic workbench' },
    { num: 3, title: 'Intermittent shutdown and POST-code isolation',  diff: 'Hard',         time: 15, obj: '5.0 / 3.0', tool: 'Diagnostic workbench' },
    { num: 4, title: 'VDI host contention and client provisioning',    diff: 'Hard',         time: 15, obj: '4.0',       tool: 'Diagnostic workbench' },
    { num: 5, title: 'Degraded array rebuild and backplane fault',     diff: 'Expert',       time: 25, obj: '3.0 / 5.0', tool: 'Diagnostic workbench' },
  ];
  const FAQ = [
    ...practiceFaqs({ key: 'aplus_core1', short: 'A+ Core 1', code: '220-1201', free: ['a laptop hardware health triage'] }),
    {
      q: 'What does an A+ Core 1 lab look like in Provant Learn?',
      a: 'Each lab puts you in a structured diagnostic workflow — a hardware fault, a mobile sync issue, a virtualisation misconfiguration — and asks you to identify the cause and the fix. The environments are representative tooling: console dashboards for hardware health, CLI-style diagnostic prompts, mobile device configuration screens, and topology diagnostic interfaces. They mirror the kind of decision-making the 220-1201 PBQs test, not actual hardware or networking equipment.',
    },
    {
      q: 'Is Provant Learn endorsed by CompTIA?',
      a: 'Provant is a CompTIA Authorised Partner, which is a formal commercial relationship. The labs themselves are not officially endorsed by CompTIA — no third-party prep platform is. Every lab is mapped to specific 220-1201 exam objectives, but CompTIA does not certify or review external lab content.',
    },
    {
      q: "What's the difference between Foundation Labs and Advanced Labs?",
      a: `Foundation Labs is the ${formatPrice(priceOf('aplus_core1_pack'))} entry pack — five A+ Core 1 scenarios covering thermal throttling diagnosis, mobile hotspot and eSIM provisioning, a model-specific printer fleet outage, switch port and VLAN misconfiguration, and a two-fault multi-symptom isolation. Advanced Labs is the ${formatPrice(priceOf('aplus_core1_pack_2'))} second pack and adds Wi-Fi channel and interference planning, UEFI boot order and Secure Boot recovery, intermittent POST-code isolation, virtual desktop host contention, and a degraded array rebuild with a backplane fault. Or grab the Exam Prep Bundle at ${formatPrice(priceOf('aplus_core1_prep_bundle'))} for both packs plus the Exam Engine — saves ${formatPrice(savingOf('aplus_core1_prep_bundle'))}.`,
    },
    {
      q: 'How much A+ Core 1 content is available right now?',
      a: "All ten A+ Core 1 labs are live — five in Foundation Labs and five in Advanced Labs — and every one is included in the pack you buy, with lifetime access. Buy either pack and you get its five labs immediately; the Exam Prep Bundle adds the Exam Engine on top.",
    },
    {
      q: 'Are these labs enough on their own to pass A+ Core 1?',
      a: `For most people, no. The labs build the practical PBQ skill the exam tests, but A+ Core 1 has a heavy multiple-choice section covering mobile devices, networking concepts, hardware identification, virtualisation, and troubleshooting theory. Pair the labs with a strong MCQ resource — either the Provant Learn Exam Engine or a third-party question bank — to cover both halves of the exam. The Exam Prep Bundle at ${formatPrice(priceOf('aplus_core1_prep_bundle'))} packages labs and Exam Engine together at a ${formatPrice(savingOf('aplus_core1_prep_bundle'))} saving.`,
    },
    {
      q: 'Will Provant Learn guarantee I pass A+ Core 1?',
      a: 'No. Any prep platform claiming to guarantee a pass is overstating what it can do. Passing depends on you, the time you put into your study, and how the exam goes on the day. What Provant Learn gives you is the realistic diagnostic-workflow practice the exam tests for — not a guarantee.',
    },
    {
      q: 'What if a lab breaks or I have a question?',
      a: 'Email the Provant Learn Support Team at support@provant.co.uk. Lab issues are usually fixed within a working day. We can also help with general platform and study questions.',
    },
    {
      q: 'Can I get a refund?',
      a: "If you've bought a pack but haven't accessed any lab yet, email support@provant.co.uk within 14 days and we'll issue a full refund. Once you've started any lab, the pack counts as performance-begun digital content under UK consumer law and the 14-day right of withdrawal lapses — but your statutory rights under the Consumer Rights Act 2015 still apply if a lab is faulty or not as described. Full terms in our Terms of Service.",
    },
  ];
  return {
    pack1Labs: PACK1_LABS,
    pack2Labs: PACK2_LABS,
    faq: FAQ,
    title: 'CompTIA A+ Core 1 (220-1201) PBQ Practice Labs | Provant Learn',
    description: 'Hands-on CompTIA A+ Core 1 (220-1201) PBQ practice labs covering mobile devices, networking, hardware, virtualisation, and troubleshooting. Realistic diagnostic workflows. One lab is free to try. One-time purchase, lifetime access.',
    searchDescription: searchLine('A+ Core 1 (220-1201) hands-on PBQ practice labs.'),
  };
})();

const aplus_core2 = (() => {
  const PACK1_LABS = [
    { num: 'F', title: 'Suspicious process: find it, stop it and quarantine it', diff: 'Easy', obj: '2.0', tool: 'Process and scan console', free: true, learnPath: '/pbq-lab/comptia-a-plus-core-2/lab/afd3655f-f966-4961-8c20-c9372ec084e9' },
    { num: 1, title: 'Disk Management — partition, volume and drive-letter repair', diff: 'Easy',         time: 10, obj: '1.0',       tool: 'Windows admin console' },
    { num: 2, title: 'Ticket triage, prioritisation and documentation quality',     diff: 'Easy',         time: 10, obj: '4.0',       tool: 'Service desk' },
    { num: 3, title: 'Workstation hardening baseline — firewall, Defender, policy', diff: 'Intermediate', time: 12, obj: '2.0',       tool: 'Diagnostic workbench' },
    { num: 4, title: 'Boot failure recovery — WinRE, bootrec and BCD rebuild',      diff: 'Hard',         time: 15, obj: '3.0',       tool: 'Windows admin console' },
    { num: 5, title: 'Malware removal — seven-step remediation under quarantine',   diff: 'Expert',       time: 25, obj: '2.0 / 3.0', tool: 'Diagnostic workbench' },
  ];
  const PACK2_LABS = [
    { num: 1, title: 'Slow boot and startup-application triage',            diff: 'Easy',         time: 10, obj: '3.0',       tool: 'Diagnostic workbench' },
    { num: 2, title: 'Local users, groups and UAC elevation repair',        diff: 'Intermediate', time: 12, obj: '1.0 / 2.0', tool: 'Windows admin console' },
    { num: 3, title: 'NTFS vs share permissions — effective-access repair', diff: 'Hard',         time: 15, obj: '2.0',       tool: 'Windows admin console' },
    { num: 4, title: 'Backup verification and change-controlled restore',   diff: 'Hard',         time: 15, obj: '4.0',       tool: 'Windows admin console' },
    { num: 5, title: 'Domain join, GPO application and profile corruption', diff: 'Expert',       time: 25, obj: '1.0',       tool: 'Diagnostic workbench' },
  ];
  const FAQ = [
    ...practiceFaqs({ key: 'aplus_core2', short: 'A+ Core 2', code: '220-1202', free: ['a suspicious process hunt on a Windows laptop'] }),
    {
      q: 'What does an A+ Core 2 lab look like in Provant Learn?',
      a: 'Each lab puts you in a structured Windows admin or incident-response workflow — auditing user accounts, quarantining malware, recovering an OS, walking through a backup drill — and asks you to identify the cause and the fix. The environments are representative tooling: Windows admin and storage console panels, a service-desk ticket queue, an endpoint hardening console, a WinRE-style recovery console, and identity, permission and backup management dashboards. They mirror the kind of decision-making the 220-1202 PBQs test, not actual Windows machines.',
    },
    {
      q: 'Is Provant Learn endorsed by CompTIA?',
      a: 'Provant is a CompTIA Authorised Partner, which is a formal commercial relationship. The labs themselves are not officially endorsed by CompTIA — no third-party prep platform is. Every lab is mapped to specific 220-1202 exam objectives, but CompTIA does not certify or review external lab content.',
    },
    {
      q: "What's the difference between Foundation Labs and Advanced Labs?",
      a: `Foundation Labs is the ${formatPrice(priceOf('aplus_core2_pack'))} entry pack — five A+ Core 2 scenarios covering Windows Disk Management repair, service-desk ticket triage and prioritisation, a workstation hardening baseline, boot failure recovery in WinRE, and the full seven-step malware removal procedure. Advanced Labs is the ${formatPrice(priceOf('aplus_core2_pack_2'))} second pack and adds slow-boot startup triage, local users and UAC elevation repair, NTFS versus share effective-access repair, a change-controlled backup restore, and a domain join with group policy and profile corruption. Or grab the Exam Prep Bundle at ${formatPrice(priceOf('aplus_core2_prep_bundle'))} for both packs plus the Exam Engine — saves ${formatPrice(savingOf('aplus_core2_prep_bundle'))}.`,
    },
    {
      q: 'How much A+ Core 2 content is available right now?',
      a: "All ten A+ Core 2 labs are live — five in Foundation Labs and five in Advanced Labs — and every one is included in the pack you buy, with lifetime access. The Core 2 Exam Engine has Study Mode today: 1,000 multiple-choice questions with full reasoning. Its timed Exam Mode is still being authored, so if you are buying the Exam Prep Bundle for timed mock exams, that part is not ready yet and unlocks on your account when it ships.",
    },
    {
      q: 'Are these labs enough on their own to pass A+ Core 2?',
      a: `For most people, no. The labs build the practical PBQ skill the exam tests, but A+ Core 2 has a heavy multiple-choice section covering operating systems, security concepts, software troubleshooting and operational procedures. Pair the labs with a strong MCQ resource — either the Provant Learn Exam Engine or a third-party question bank — to cover both halves of the exam. The Exam Prep Bundle at ${formatPrice(priceOf('aplus_core2_prep_bundle'))} packages labs and Exam Engine together at a ${formatPrice(savingOf('aplus_core2_prep_bundle'))} saving.`,
    },
    {
      q: 'Will Provant Learn guarantee I pass A+ Core 2?',
      a: 'No. Any prep platform claiming to guarantee a pass is overstating what it can do. Passing depends on you, the time you put into your study, and how the exam goes on the day. What Provant Learn gives you is the realistic Windows-admin and incident-response practice the exam tests for — not a guarantee.',
    },
    {
      q: 'What if a lab breaks or I have a question?',
      a: 'Email the Provant Learn Support Team at support@provant.co.uk. Lab issues are usually fixed within a working day. We can also help with general platform and study questions.',
    },
    {
      q: 'Can I get a refund?',
      a: "If you've bought a pack but haven't accessed any lab yet, email support@provant.co.uk within 14 days and we'll issue a full refund. Once you've started any lab, the pack counts as performance-begun digital content under UK consumer law and the 14-day right of withdrawal lapses — but your statutory rights under the Consumer Rights Act 2015 still apply if a lab is faulty or not as described. Full terms in our Terms of Service.",
    },
  ];
  return {
    pack1Labs: PACK1_LABS,
    pack2Labs: PACK2_LABS,
    faq: FAQ,
    title: 'CompTIA A+ Core 2 (220-1202) PBQ Practice Labs | Provant Learn',
    description: 'Hands-on CompTIA A+ Core 2 (220-1202) PBQ practice labs covering operating systems, security, software troubleshooting, and operational procedures. Realistic Windows admin and incident-response workflows. One lab is free to try. One-time purchase, lifetime access.',
    searchDescription: searchLine('A+ Core 2 (220-1202) hands-on PBQ practice labs.'),
  };
})();

export const CERT_PAGES = { secplus, netplus, cysa, aplus_core1, aplus_core2 };

// eslint-disable-next-line no-unused-vars
const keepImports = [priceOf, savingOf, lookup, formatPrice];
