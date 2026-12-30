import {immigrationTopics} from './immigration-topics.mjs'
import {courtTopics} from './court-topics.mjs'

// The menu label is the client's heading. The topics beneath it belong on the page.
const pages = [
  {
    "slug": "family-visas",
    "name": "Family Reunion",
    "short": "Family petitions, marriage-based green cards and fiancé visas.",
    "intro": "Whether you’re bringing a parent to Brooklyn or planning a wedding with a fiancé abroad, your relationship and where you each live shape the next step.",
    "helpTitle": "Preparing a petition for your family",
    "help": "Stanislav Ladnik can review who can petition for your relative and which civil records you’ll need from each country. For a marriage case, we look for records that tell the story of your shared life, including periods you have had to spend apart.",
    "bring": [
      "Marriage, birth and prior divorce records",
      "Your current locations and immigration history",
      "Joint records and notices from earlier filings"
    ],
    "question": "What if we are engaged?",
    "answer": "A U.S. citizen may be able to sponsor a fiancé abroad for a K-1 visa. That route generally requires marriage to the petitioner within 90 days of arrival, followed by a separate application for residence.",
    "related": [
      "green-cards",
      "nonimmigrant-visas"
    ]
  },
  {
    "slug": "work-permits-travel-documents",
    "name": "Work Authorization & Travel Documents",
    "short": "Work permits and advance parole.",
    "intro": "A pending case can raise two urgent questions. When can I work, and can I travel to see my family? The answers depend on different rules.",
    "helpTitle": "What we check before you travel",
    "help": "Our office compares the category on your card with the filing receipt and your underlying case. Before a trip, we review prior entries, any court orders and the consequences departure may have for an application that is still pending.",
    "bring": [
      "Front and back of any work or travel card",
      "Application receipts and expiration dates",
      "Travel dates and the reason for the trip"
    ],
    "question": "Does advance parole guarantee entry?",
    "answer": "No. Border officials make a decision when you return. Get advice before leaving, especially if you have an old order or a history of time without lawful status.",
    "related": [
      "green-cards",
      "asylum"
    ]
  },
  {
    "slug": "green-cards",
    "name": "Green Cards & Adjustment of Status",
    "short": "Permanent residency, renewals and removal of conditions.",
    "intro": "You may be applying for residence for the first time, replacing a lost card or approaching the end of a two-year conditional card. Each calls for a different filing.",
    "helpTitle": "A review of your residency records",
    "help": "Bring the card and every receipt to the Brooklyn office. We can check the category, reconcile names and dates across filings, and discuss whether a marriage-based petition to remove conditions needs joint evidence or a waiver analysis.",
    "bring": [
      "Passport, entry record and any green card",
      "Petition and adjustment receipts",
      "Evidence of shared life if residence was based on marriage"
    ],
    "question": "Can I renew my two-year marriage card with Form I-90?",
    "answer": "Removal of conditions generally requires Form I-751. Timing and exceptions depend on the filing basis. Seek advice early, including if you are separated or the card has expired.",
    "related": [
      "family-visas",
      "citizenship-and-naturalization"
    ]
  },
  {
    "slug": "citizenship-and-naturalization",
    "name": "Citizenship & Naturalization",
    "short": "U.S. citizenship applications and naturalization interviews.",
    "intro": "A naturalization interview often begins with ordinary details, such as past addresses and trips. A missing date can point to a larger question about eligibility.",
    "helpTitle": "Practicing for your interview",
    "help": "With Stanislav Ladnik, you can reconstruct trips from passport stamps and other records, then practice answering questions about the application in your own words. Bring any concern about a past arrest or inaccurate filing to the first meeting.",
    "bring": [
      "Resident card and old passports",
      "Addresses, workplaces and travel dates",
      "Court dispositions and any prior immigration decisions"
    ],
    "question": "What follows a successful interview?",
    "answer": "USCIS may issue a decision or ask for additional evidence. An applicant who is approved generally becomes a citizen at the oath ceremony.",
    "related": [
      "green-cards",
      "work-permits-travel-documents"
    ]
  },
  {
    "slug": "removal-defense",
    "name": "Deportation & Removal Defense",
    "short": "Immigration court representation and bond hearings.",
    "intro": "A Notice to Appear describes the government’s allegations. The first thing to check is whether the dates, entry history and legal charges match your records.",
    "helpTitle": "How we assess your defense",
    "help": "At the Law Office of Stanislav Ladnik, we can go through the allegations line by line, compare them with your entry documents and discuss how a family petition or protection claim may affect your defense.",
    "bring": [
      "Notice to Appear and all hearing notices",
      "Prior orders, petitions and immigration decisions",
      "Entry records and important family dates"
    ],
    "question": "What if the notice has no hearing date?",
    "answer": "A separate notice may follow. Check your case with the court and keep your address current with the proper authorities. Do not wait for a consultation to address an upcoming hearing.",
    "related": [
      "immigration-detention-defense",
      "immigration-appeals"
    ]
  },
  {
    "slug": "nonimmigrant-visas",
    "name": "Nonimmigrant Visas",
    "short": "Tourist, student, business and investor visas.",
    "intro": "What will you actually do in the United States? A business meeting, a semester in school and managing an investment can require very different visa categories.",
    "helpTitle": "How we review your travel plans",
    "help": "We work through the proposed itinerary with you. A school’s start date, a contract describing your role or a business plan can reveal a mismatch before it becomes an interview problem.",
    "bring": [
      "Passport and prior visa or refusal records",
      "School, meeting or investment documents",
      "Most recent I-94 record if you are here"
    ],
    "question": "Which date tells me how long I can stay?",
    "answer": "Check your admission record and any later status decision. An I-94 may show a date or a duration-of-status notation. The visa stamp alone cannot answer this question.",
    "related": [
      "work-permits-travel-documents",
      "family-visas"
    ]
  },
  {
    "slug": "immigration-appeals",
    "name": "Immigration Appeals & Motions",
    "short": "Appeals, motions to reopen and motions to reconsider.",
    "intro": "The last page of a decision can matter as much as the first. It may identify the reviewing body, what you can file and the time allowed.",
    "helpTitle": "Where we look for an error",
    "help": "Our first task is to read the decision alongside what was actually filed. We can identify an overlooked exhibit, locate a disputed finding and discuss which issue a reviewing body has authority to address.",
    "bring": [
      "All pages of the decision and proof of delivery",
      "Original applications, exhibits and hearing records",
      "New documents and when they became available"
    ],
    "question": "Does filing more papers stop removal?",
    "answer": "Do not assume it does. The effect depends on the decision and filing. A separate request for a stay may be needed. Tell counsel immediately if removal is scheduled.",
    "related": [
      "immigration-detention-defense",
      "federal"
    ]
  },
  {
    "slug": "asylum",
    "name": "Asylum & Humanitarian Relief",
    "short": "Asylum and humanitarian protection.",
    "intro": "If returning home feels dangerous, begin with a private conversation about what happened, who was involved and what you believe would happen if you returned.",
    "helpTitle": "Telling your story safely",
    "help": "You can start with a timeline in the language you know best. Stanislav Ladnik speaks Russian and Ukrainian, among other languages. We can identify gaps in the record and discuss safe ways to document events without putting relatives at risk.",
    "bring": [
      "Arrival dates, hearing notices and prior filings",
      "A private chronology of events",
      "Any records you already have and can safely share"
    ],
    "question": "Who hears an asylum application?",
    "answer": "USCIS handles many affirmative applications. In removal proceedings, an immigration judge generally considers a defensive claim. Exceptions apply, so bring every notice to the consultation.",
    "related": [
      "removal-defense",
      "immigration-detention-defense"
    ]
  },
  {
    "slug": "immigration-detention-defense",
    "name": "Deportation, Removal & Immigration Detention Defense",
    "short": "Removal proceedings, detention, release and stays of removal.",
    "intro": "When a relative is detained, the family may be dealing with two separate questions. Who can decide whether the person goes home, and what happens next in immigration court?",
    "helpTitle": "How our office can help your family",
    "help": "Tell us where your relative is being held and when they last heard from the court. Stanislav Ladnik can review the custody papers alongside the hearing schedule, identify who has authority to act and explain what the family can gather first.",
    "bring": [
      "Full name and A-number, if known",
      "Current facility and date of detention",
      "Custody notices, court papers and any removal order"
    ],
    "question": "What if I only have part of the paperwork?",
    "answer": "Start with the most recent notice or a clear photo of it. Tell us immediately about a scheduled removal, an upcoming hearing or an urgent medical concern.",
    "related": [
      "removal-defense",
      "immigration-appeals"
    ]
  }
]
export const federal = {
  "name": "Federal Immigration Litigation",
  "title": "Federal Immigration Litigation in New York",
  "image": "courthouse",
  "icon": "bank",
  "description": "Explore federal court options in New York for immigration delays, agency decisions and detention. Speak with Stanislav Ladnik in Brooklyn.",
  "intro": "A case can stall for months, end in a denial, or leave someone in custody. Each problem raises a different question about what a federal judge can do.",
  "heading": "What has happened in your case?",
  "note": "Bring the full decision, the envelope it came in and any appeal or custody records. Our office can identify the agency involved, examine the court’s authority and flag dates that need immediate attention.",
  sections:courtTopics.federal,
  helpTitle:'Review a possible federal case',
  help:'A delayed application, a denial and a detention order each call for different records. Our office can identify the decision or overdue action at issue and check whether a court can hear your request. Bring any deadlines to our attention when you call.',
  bring:['Receipt numbers and a dated case history','Notices, denials or custody decisions','Agency inquiries and responses'],
  question:'Does going to federal court stop another deadline?',
  answer:'Do not assume so. A filing in one court may leave another deadline or a removal order in effect. Share the dates from every notice with your lawyer.',
  related:['immigration-appeals','immigration-detention-defense']
}
const images={'family-visas':'reunion','work-permits-travel-documents':'documents','citizenship-and-naturalization':'citizen'}
export const immigrationServices=pages.map(p=>({
  ...p,group:'immigration',image:images[p.slug],title:p.slug==='family-visas'?'Family Reunion and Immigration in Brooklyn':p.name,
  description:p.intro,sections:p.slug==='immigration-detention-defense'?courtTopics.detention:immigrationTopics[p.slug]
}))
// Keep existing bookmarks usable after folding former individual pages into their parent topics.
export const formerRoutes=Object.fromEntries([
  ...courtTopics.detention.filter(s=>!['removal-defense','habeas-corpus'].includes(s.slug)).map(s=>[s.slug,'immigration-detention-defense']),
  ...courtTopics.federal.map(s=>[s.slug,'federal'])
])
const blogSources={
  "nta": [
    "Understanding a Notice to Appear",
    "https://www.justice.gov/eoir/notice-appear"
  ],
  "master": [
    "Master calendar hearings",
    "https://www.justice.gov/eoir/policy-manual-eoir/part-II/icpm/chapter-3-14"
  ],
  "renewal": [
    "Renewing or replacing a card",
    "https://www.usa.gov/renew-green-card"
  ],
  "green": [
    "Adjustment of status",
    "https://www.usa.gov/adjustment-of-status"
  ],
  "duty": [
    "Federal mandamus statute",
    "https://uscode.house.gov/us/usc/t28/s1361/"
  ],
  "delay": [
    "Scope of judicial review",
    "https://uscode.house.gov/us/usc/t5/s706/"
  ]
}
export const reference=keys=>keys.split(' ').map(k=>blogSources[k])
