// Section anchors are local to each page. Both pages address habeas from different perspectives.
const code = (title, section) => 'https://uscode.house.gov/us/usc/t'+title+'/s'+section+'/'
const regulation = (part, section) =>
  'https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-'+part+
  (part===241 ? '/subpart-A' : '')+'/section-'+part+'.'+section
const courtManual = chapter => 'https://www.justice.gov/eoir/policy-manual-eoir/part-II/icpm/chapter-'+chapter
const boardManual = chapter => 'https://www.justice.gov/eoir/policy-manual-eoir/part-III/bia/chapter-'+chapter

export const courtTopics = {
  federal: [
    {
      title:'Habeas corpus petitions',
      slug:'habeas-corpus',
      paragraphs:[
        'A habeas corpus petition asks a federal judge to decide whether the government has lawful grounds to keep someone in custody. For example, a person may dispute which detention law applies or whether they have had a fair opportunity to challenge their confinement.',
        'The petition explains who is holding the person, the authority the government relies on and the relief requested. Depending on the claim, a court may consider release or a new custody hearing. A challenge to a final removal order generally follows a separate process in a federal court of appeals.'
      ],
      refs:[
        ['Federal habeas authority',code(28,2241)],
        ['What a petition must address',code(28,2242)],
        ['Judicial review of removal orders',code(8,1252)]
      ]
    },
    {
      title:'Mandamus actions for delayed immigration applications',
      slug:'immigration-mandamus',
      paragraphs:[
        'Which step is overdue? An applicant who completed an interview a year ago may be waiting for a decision. Another applicant may still owe the agency a document. The interview notice, any request for evidence and proof of delivery help distinguish those situations.',
        'A mandamus action asks a federal court to require an official to carry out a clear legal duty owed to you. The Administrative Procedure Act may also permit a challenge when an agency unreasonably delays a specific action the law requires.',
        'The length of the wait alone rarely answers whether a lawsuit is available. We review what the agency must do, whether a court can intervene and how the delay affects you. Even if a judge orders a decision, the agency may deny the application.'
      ],
      refs:[
        ['Federal mandamus statute',code(28,1361)],
        ['Review of agency delays',code(5,706)],
        ['Supreme Court guidance on required actions','https://www.govinfo.gov/content/pkg/USREPORTS-542/pdf/USREPORTS-542-55.pdf']
      ]
    },
    {
      title:'Federal court challenges to immigration agency decisions',
      slug:'federal-agency-review',
      paragraphs:[
        'Suppose a denial says a required document was missing, but you have a delivery receipt. Save the entire submission, the receipt and every page of the denial. The key questions include what reached the agency, what the decision says about it and which review options remain open.',
        'The Administrative Procedure Act can allow review of certain final agency decisions when there is no other adequate remedy in court. Immigration law limits review of some decisions, particularly those left to an official’s discretion.',
        'A final removal order generally goes to a federal court of appeals through a petition for review. The filing period is usually 30 days from the final order. Have counsel check the dates immediately, even if you also plan to ask the agency to reconsider.'
      ],
      refs:[
        ['Which agency actions a court can review',code(5,704)],
        ['Limits on immigration review',code(8,1252)],
        ['Second Circuit filing guidance','https://www.ca2.uscourts.gov/clerk/case_filing/appealing_a_case/agency_case/petition_for_review.html']
      ]
    },
    {
      title:'Challenges to unlawful or prolonged immigration detention',
      slug:'prolonged-detention',
      paragraphs:[
        'Two people arrested on the same day can face different custody rules. One may still be contesting removal. The other may have a final order and be waiting for a country to issue travel documents. Start with the dates of custody decisions, hearings, appeals and any orders pausing removal.',
        'In some cases after a final order, the question becomes whether the government can realistically carry out removal in the foreseeable future. Letters from a consulate, requests for a passport and proof of cooperation can show why travel has stalled. Time in detention alone does not guarantee release.'
      ],
      refs:[
        ['Custody while a case is pending',code(8,1226)],
        ['Detention after a removal order',code(8,1231)],
        ['Review when removal appears unlikely',regulation(241,13)],
        ['Zadvydas v. Davis','https://www.govinfo.gov/content/pkg/USREPORTS-533/pdf/USREPORTS-533-678.pdf']
      ]
    }
  ],
  detention: [
    {
      title:'Deportation and removal proceedings',
      slug:'removal-defense',
      paragraphs:[
        'The Notice to Appear, also called Form I-862, lists the facts the Department of Homeland Security alleges and the legal reasons it believes you can be removed. A date of entry, the status you held or an earlier departure may be in dispute.',
        'Compare the notice with your passport, entry record and prior decisions. Keep any separate hearing notice and update your contact information with the immigration court if you move. Missing a hearing can lead to an order of removal in your absence.'
      ],
      refs:[
        ['Understanding a Notice to Appear','https://www.justice.gov/eoir/notice-appear'],
        ['Removal hearing procedures',code(8,'1229a')]
      ]
    },
    {
      title:'Immigration court representation',
      slug:'immigration-court',
      paragraphs:[
        'At an individual hearing, the judge may hear testimony and examine evidence about whether you can be removed or qualify for relief. Your lawyer can question witnesses, challenge evidence and explain how the law applies to the facts in your record.',
        'A witness who saw an event can explain details that a brief written statement leaves out. Tell counsel early who could testify, what each person knows firsthand and which language or dialect they speak. The court may require a witness list and exhibits well before the hearing.'
      ],
      refs:[
        ['Finding legal representation','https://www.justice.gov/eoir/legal-representation-icor'],
        ['Individual hearings and witnesses',courtManual('3-15')]
      ]
    },
    {
      title:'Immigration bond hearings',
      slug:'immigration-bond',
      paragraphs:[
        'A bond hearing concerns release from custody while a case proceeds. An immigration judge can review certain custody decisions, but the law limits that authority in some cases. Look for the written decision explaining why the person is being held and any amount the government set.',
        'When the judge can consider bond, questions often include safety and whether the person will attend future hearings. A relative can document an offer of housing, explain how the person will get to court and provide records of past appearances. Bond and removal cases have separate files, so check which documents the judge has for each hearing.'
      ],
      refs:[
        ['Immigration court bond proceedings',courtManual('8-3')],
        ['Detention and bond rules',code(8,1226)]
      ]
    },
    {
      title:'Master hearings',
      slug:'master-calendar-hearings',
      paragraphs:[
        'A master calendar hearing often sets the course of the case. The judge may ask which allegations you admit or deny, whether you contest the charges and what relief you plan to seek. Tell the court if you need an interpreter or cannot understand the interpretation.',
        'A short hearing can produce several deadlines. Before leaving, clarify the date for filing each application, when supporting documents are due and how to attend the next hearing. The filing dates may come months before you return to court.'
      ],
      refs:[
        ['Master calendar hearing procedures',courtManual('3-14')],
        ['Court interpreters',courtManual('3-10')]
      ]
    },
    {
      title:'Habeas corpus petitions',
      slug:'habeas-corpus',
      paragraphs:[
        'If a relative has been transferred between detention facilities, write down the name and location of each facility and when the move occurred. The current place of detention can affect which federal district court can hear a habeas corpus petition challenging unlawful immigration detention.',
        'For a family in Brooklyn, the court that handles the immigration case may be far from the facility holding a loved one. Gather custody notices, bond rulings and any explanation for continued detention. These records help counsel identify who holds the person and what a federal judge could review.'
      ],
      refs:[
        ['Federal habeas petition requirements',code(28,2242)],
        ['U.S. Courts habeas petition form','https://www.uscourts.gov/forms-rules/forms/petition-a-writ-habeas-corpus-under-28-usc-ss-2241'],
        ['Second Circuit decision on detention and transfers','https://ww3.ca2.uscourts.gov/decisions/OPN/25-1019_opn.pdf']
      ]
    },
    {
      title:'Requests for release from ICE custody',
      slug:'ice-release',
      paragraphs:[
        'The first step is to identify the detention authority and any existing removal order. In some cases, immigration officials may consider a request for parole based on an urgent humanitarian need or a significant public benefit. Different custody review procedures may apply after a final order.',
        'If a serious medical condition is part of the request, a clinician’s letter can explain the treatment needed and why continued detention raises concern. A family member can provide a proposed address, transportation arrangements and a plan for follow-up visits and required check-ins.'
      ],
      refs:[
        ['Parole and release conditions',regulation(212,5)],
        ['Custody review after a removal order',regulation(241,4)]
      ]
    },
    {
      title:'Stays of removal',
      slug:'stays-of-removal',
      paragraphs:[
        'A stay temporarily pauses enforcement of a removal order. Some appeals or motions carry an automatic stay in specific circumstances. In other cases, a person must ask for a stay and obtain a decision granting it. Filing a federal petition for review alone does not stop removal.',
        'If removal may be imminent, give counsel the exact date and time you were told, the latest order and proof of any pending filings. Depending on the case, a request may belong with ICE, an immigration judge, the Board of Immigration Appeals or a federal court. Check when any existing stay ends and what instructions still apply.'
      ],
      refs:[
        ['Automatic stays',boardManual('5-2')],
        ['Requests for a discretionary stay',boardManual('5-3')],
        ['Administrative stays and Form I-246',regulation(241,6)],
        ['Federal court review and stays',code(8,1252)]
      ]
    }
  ]
}
