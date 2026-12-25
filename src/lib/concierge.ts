import { SCHOOL_INFO } from "@/data/school";

export interface ConciergeResponse {
  mode: "safeguarding_escalation" | "standard";
  answer: string;
  links?: { label: string; href: string; external?: boolean }[];
}

const SAFEGUARDING_TRIGGERS = [
  "safeguarding",
  "safeguard",
  "bullying",
  "bully",
  "bullied",
  "abuse",
  "abused",
  "harm",
  "self-harm",
  "self harm",
  "unsafe",
  "emergency",
  "danger",
  "hurt",
  "hurting",
  "grooming",
  "suicide",
  "suicidal",
  "violence",
  "assault",
  "neglect",
  "threat",
];

export function hasSafeguardingTrigger(input: string): boolean {
  const normalized = input.toLowerCase();
  return SAFEGUARDING_TRIGGERS.some((term) => normalized.includes(term));
}

export function answerSchoolQuery(rawQuery: string): ConciergeResponse {
  const query = rawQuery.trim().toLowerCase();

  if (hasSafeguardingTrigger(query)) {
    return {
      mode: "safeguarding_escalation",
      answer:
        "This assistant does not handle safeguarding, welfare, or emergency concerns. Please contact our Designated Safeguarding Lead or emergency services directly using the verified contacts below.",
    };
  }

  if (query.includes("term") || query.includes("holiday") || query.includes("calendar") || query.includes("half term")) {
    return {
      mode: "standard",
      answer:
        "Term 3 begins on Monday 4 January 2027 and ends on Friday 12 February 2027 (February half-term is 15 to 19 February 2027). Term 4 runs 22 February to 25 March 2027, Term 5 runs 12 April to 28 May 2027, and Term 6 runs 7 June to 16 July 2027.",
      links: [{ label: "View term dates", href: "/term-dates" }],
    };
  }

  if (query.includes("admission") || query.includes("year 7") || query.includes("apply") || query.includes("rbwm") || query.includes("slough") || query.includes("tour") || query.includes("open evening")) {
    return {
      mode: "standard",
      answer:
        "Churchmead offers 120 Year 7 places per cohort. Applications are administered by the Royal Borough of Windsor and Maidenhead (RBWM) or Slough Borough Council, with a closing date of 31 October in the year before entry. In-year transfers and waiting lists are handled directly via admissions@churchmead.org. You can also book a Year 7 or Sixth Form tour online.",
      links: [
        { label: "Book a tour", href: "/admissions#book-tour" },
        { label: "Admissions guide", href: "/admissions" },
      ],
    };
  }

  if (query.includes("uniform") || query.includes("blazer") || query.includes("tie") || query.includes("pe kit") || query.includes("shoes") || query.includes("pre-loved")) {
    return {
      mode: "standard",
      answer:
        "Students wear a navy blazer with the Churchmead logo, white shirt, Churchmead tie (from the school office), grey trousers or simple-pleat grey skirt, and plain black low-heeled school shoes (no trainers or boots). Uniform suppliers are Goyals School Wear in Maidenhead and Aqua Uniforms in Langley. Free pre-loved uniform is also available from the school office.",
      links: [{ label: "View uniform rules", href: "/admissions#uniform" }],
    };
  }

  if (query.includes("absent") || query.includes("absence") || query.includes("ill") || query.includes("sick")) {
    return {
      mode: "standard",
      answer:
        "To report a morning absence before 8:30am, use our 4-field Morning Absence Reporter or call the school office directly on 01753 211330.",
      links: [
        { label: "Report absence", href: "/parents/report-absence" },
        { label: "Call 01753 211330", href: SCHOOL_INFO.phoneHref },
      ],
    };
  }

  if (query.includes("arbor") || query.includes("portal") || query.includes("office 365") || query.includes("login") || query.includes("parents evening")) {
    return {
      mode: "standard",
      answer:
        "Parents and carers use the Arbor Parent Portal and Arbor App for messages, attendance, timetables, lunch payments, and booking Parents' Evening consultations. Staff and students sign in via Office 365 SSO.",
      links: [
        { label: "Open Arbor Portal", href: SCHOOL_INFO.portals.arbor, external: true },
        { label: "Office 365 SSO", href: SCHOOL_INFO.portals.office365, external: true },
      ],
    };
  }

  if (query.includes("time") || query.includes("day") || query.includes("start") || query.includes("finish") || query.includes("hours")) {
    return {
      mode: "standard",
      answer:
        "Students should arrive on site by 8:20am. Tutor Time and Registration begin at 8:30am, Morning Break is at 10:50am, Lunch is at 1:10pm, and the school day finishes at 3:00pm (32.5 hours per week), followed by clubs and enrichment.",
      links: [{ label: "School day timings", href: "/term-dates#school-day" }],
    };
  }

  if (query.includes("sixth form") || query.includes("a-level") || query.includes("a level") || query.includes("btec") || query.includes("curriculum") || query.includes("subject")) {
    return {
      mode: "standard",
      answer:
        "Churchmead teaches a broad Key Stage 3 and GCSE curriculum alongside a thriving Sixth Form offering A-Levels (including English Literature, Biology, Chemistry, Physics, History, Geography, Drama, Art & Design, Psychology, Sociology) and BTEC Level 3 qualifications in Engineering, Food & Nutrition, and Health & Social Care.",
      links: [{ label: "Explore curriculum", href: "/curriculum" }],
    };
  }

  if (query.includes("hire") || query.includes("letting") || query.includes("sports hall") || query.includes("pitch") || query.includes("facility") || query.includes("facilities")) {
    return {
      mode: "standard",
      answer:
        "Community groups can hire our Sports Hall, Outdoor Pitches, refurbished Assembly Hall, and specialist classrooms outside school hours. Enquiries are coordinated by Heidi David, School Business Manager.",
      links: [{ label: "Facility hire enquiry", href: "/facilities-hire" }],
    };
  }

  if (query.includes("contact") || query.includes("phone") || query.includes("email") || query.includes("address") || query.includes("where") || query.includes("headteacher") || query.includes("sendco")) {
    return {
      mode: "standard",
      answer:
        "Churchmead Church of England School is at Priory Way, Datchet, Berkshire, SL3 9JQ. Call 01753 211330 or email office@churchmead.org. Headteacher: Mr C Tomes · Deputy Headteacher: N Reidy · Assistant Headteacher & DSL: R Jenkins · SENDCo: Miss A Loach.",
      links: [
        { label: "Contact school", href: "/contact" },
        { label: "Call 01753 211330", href: SCHOOL_INFO.phoneHref },
      ],
    };
  }

  return {
    mode: "standard",
    answer:
      "I can help with verified information on 2026/27 term dates, Year 7 and Sixth Form admissions, school uniform, the 8:30am to 3:00pm school day, Arbor, reporting an absence, curriculum subjects, and facility hire. For anything else, please call reception on 01753 211330 or email office@churchmead.org.",
    links: [
      { label: "View term dates", href: "/term-dates" },
      { label: "Admissions guide", href: "/admissions" },
      { label: "Contact school", href: "/contact" },
    ],
  };
}
