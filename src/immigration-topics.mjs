// Keep subtopics with their parent page. Each reference belongs to the section it supports.
const uscis = (name, path) => [name, 'https://www.uscis.gov/' + path]
const state = (name, path) => [name, 'https://travel.state.gov/content/travel/en/us-visas/' + path]
const justice = (name, path) => [name, 'https://www.justice.gov/eoir/' + path]
const court = (name, chapter) => justice(name, 'policy-manual-eoir/part-II/icpm/chapter-' + chapter)
const board = (name, chapter) => justice(name, 'policy-manual-eoir/part-III/bia/chapter-' + chapter)

export const immigrationTopics = {
  'family-visas': [
    {
      title: 'Family petitions',
      paragraphs: [
        'A U.S. citizen can petition for a spouse or a son or daughter. To petition for a parent or sibling, the citizen must be at least 21. A permanent resident can petition for a spouse or an unmarried son or daughter. A child’s age and a change in marital status can affect which category applies.',
        'For a petition on Form I-130, start with the records that connect the two people. Siblings might need both birth certificates showing a common parent. If that parent used different surnames, a marriage certificate or name change order can explain the difference.',
        'An approved petition establishes the family relationship for immigration purposes. A relative in a preference category may still have to wait for a visa number. Keep the approval notice so you can check the category and priority date when planning the next filing.'
      ],
      refs: [
        ['Who can sponsor a relative', 'https://www.usa.gov/sponsor-family-member'],
        uscis('Family petition instructions', 'sites/default/files/document/forms/i-130instr.pdf'),
        state('Visa availability and interview scheduling', 'visa-information-resources/iv-wait-times.html')
      ]
    },
    {
      title: 'Marriage-based green cards',
      paragraphs: [
        'The marriage certificate shows when and where you married. Immigration officers also look at whether you intended to build a life together. A shared lease, insurance coverage or records of household expenses can help show how you actually live.',
        'Couples living in different countries may have few joint bills. A record of visits, correspondence and plans for the next move can help explain how the relationship developed while you lived apart.',
        'A spouse abroad generally completes immigrant visa processing through a U.S. consulate. For a spouse already in New York, the next question is whether the person qualifies to apply here. How they entered the country and any earlier immigration proceedings can affect that answer.'
      ],
      refs: [
        state('Immigrant visas for spouses', 'immigrate/family-immigration/immigrant-visa-for-spouse.html'),
        uscis('Applying for residence in the United States', 'green-card/green-card-processes-and-procedures/adjustment-of-status')
      ]
    },
    {
      title: 'Fiancé visas',
      paragraphs: [
        'A U.S. citizen planning a wedding in the United States with a fiancé abroad can explore the K-1 process. Both partners must be legally free to marry. The couple generally must have met in person during the two years before the petition is filed, with limited exceptions.',
        'The citizen starts with Form I-129F. Travel records, photographs together and proof that any earlier marriages ended can support the petition. If the couple decides to marry abroad before the visa is issued, they should review the spousal route before continuing.',
        'After admission on a K-1 visa, the couple must marry each other within 90 days. The new spouse then applies separately for permanent residence.'
      ],
      refs: [
        uscis('Fiancé petition requirements', 'sites/default/files/document/forms/i-129finstr.pdf'),
        state('The K-1 visa process', 'immigrate/family-immigration/nonimmigrant-visa-for-a-fiance-k-1.html')
      ]
    }
  ],

  'work-permits-travel-documents': [
    {
      title: 'Work permits',
      paragraphs: [
        'An Employment Authorization Document, often called an EAD, shows that a person has permission to work during a particular period. Some people have that permission through their immigration status. Others must qualify for a specific category and receive authorization before starting a job.',
        'Form I-765 asks which category applies. For example, a pending application for permanent residence and a pending asylum application have different requirements. A receipt for a family petition alone does not establish permission to work.',
        'If your card is expiring, find the category printed on the front and the receipt for any renewal. Before relying on a receipt at work, check whether the rules for that category and filing date allow continued employment.'
      ],
      refs: [uscis('Employment authorization categories', 'employment-authorization')]
    },
    {
      title: 'Advance parole',
      paragraphs: [
        'Advance parole lets certain people travel abroad and ask to return while their immigration case is pending. A person with a pending green card application who leaves without the required travel document may be treated as having abandoned the application. There are limited exceptions.',
        'Form I-131 covers several kinds of travel documents. A receipt showing you requested advance parole is different from the document itself. Before making plans, read the dates and any limits on entries on the document you received.',
        'A work card serves both purposes only if it also authorizes travel. If the card says it is invalid for reentry, look for a separate travel document and get advice before leaving the United States.'
      ],
      refs: [
        uscis('Travel document options', 'green-card/green-card-processes-and-procedures/travel-documents'),
        uscis('Advance parole instructions', 'sites/default/files/document/forms/i-131instr.pdf')
      ]
    }
  ],

  'green-cards': [
    {
      title: 'Permanent residency',
      paragraphs: [
        'A person in the United States who qualifies for permanent residence may be able to apply through adjustment of status on Form I-485. Eligibility depends on the immigration category, visa availability, the person’s entry history and any legal barriers that apply.',
        'For example, someone with an approved family petition may still need to wait before filing for adjustment. A person living overseas usually completes the immigrant visa process abroad. Confirming the filing route early can spare a family an unnecessary application fee.'
      ],
      refs: [uscis('Adjustment of status steps', 'green-card/green-card-processes-and-procedures/adjustment-of-status')]
    },
    {
      title: 'Renewals',
      paragraphs: [
        'For a standard ten-year green card, Form I-90 is generally used when the card has expired or will expire within six months. The same form can cover a lost card, a name change or a printing error. The evidence depends on the reason you select.',
        'If you have filed to renew, check whether the receipt extends the card’s validity and how long the extension lasts. Keep the receipt with the old card. If the card is missing and you need proof of residence, ask about temporary evidence.'
      ],
      refs: [uscis('Renewing or replacing your green card', 'green-card/after-we-grant-your-green-card/replace-your-green-card')]
    },
    {
      title: 'Removal of conditions',
      paragraphs: [
        'A person who gains residence through a marriage that is less than two years old generally receives conditional residence for two years. For a joint petition on Form I-751, the usual filing window is the 90 days immediately before that status expires.',
        'Records from throughout the marriage can show how the couple shared responsibilities over time. A lease renewal, changes to a health plan and tax filings may each document a different period.',
        'Divorce, a spouse’s death or abuse can change how a petition is filed. An individual filing or a waiver may be available under different timing rules. Seek advice promptly if filing together is difficult or unsafe.'
      ],
      refs: [
        uscis('Conditions on marriage-based residence', 'green-card/after-we-grant-your-green-card/conditional-permanent-residence/removing-conditions-on-permanent-residence-based-on-marriage'),
        uscis('When to file Form I-751', 'forms/when-to-file-your-petition-to-remove-conditions')
      ]
    }
  ],

  'citizenship-and-naturalization': [
    {
      title: 'U.S. citizenship applications',
      paragraphs: [
        'Many permanent residents apply for naturalization on Form N-400 under the five-year rule. A different period may apply to certain spouses of U.S. citizens. If a parent was a U.S. citizen when you were born or became one during your childhood, first check whether you acquired citizenship through that parent.',
        'For the usual five-year route, applicants generally need 30 months of physical presence in the United States during that period. Continuous residence is a separate requirement. A long absence may interrupt residence even when the total time spent here meets the physical presence requirement.',
        'Review the addresses, travel dates and employment history on your application together. If the dates show an extended stay abroad, look for records that explain where you kept your home and when you returned.'
      ],
      refs: [
        uscis('Five-year naturalization requirements', 'citizenship/learn-about-citizenship/citizenship-and-naturalization/i-am-a-lawful-permanent-resident-of-5-years'),
        uscis('Naturalization application instructions', 'sites/default/files/document/forms/n-400instr.pdf')
      ]
    },
    {
      title: 'Naturalization interviews',
      paragraphs: [
        'The officer reviews your application with you under oath. Make a short list of changes since you filed, such as a new address, a trip abroad or a change in marital status. Check the interview notice for the original documents you need to bring.',
        'Most applicants also complete English and civics tests. Which civics test applies can depend on the filing date. Before studying, check the current materials and whether you qualify for a language exception, disability exception or accommodation.',
        'If a question is unclear, you can ask the officer to repeat it or put it another way. If the officer requests additional documents, keep the written instructions and note the response deadline before you leave.'
      ],
      refs: [
        uscis('What to expect at the interview', 'citizenship/learn-about-citizenship/commonly-asked-questions-about-the-naturalization-process'),
        uscis('English and civics testing', 'policy-manual/volume-12-part-e-chapter-2')
      ]
    }
  ],

  'removal-defense': [
    {
      title: 'Immigration court representation',
      paragraphs: [
        'At a master calendar hearing, the judge may ask you to respond to the allegations in your Notice to Appear. A lawyer can separate questions about the facts, such as your date of entry, from the legal question of whether those facts support a charge of removal.',
        'If you apply for relief, the court may schedule an individual hearing to consider testimony and documents. A witness who saw an event may be able to explain a detail that a written report leaves out. Your attorney can work with you to identify those witnesses and arrange for interpretation.',
        'The deadline for applications or exhibits may come well before the hearing. Keep each scheduling order with your court notices, even after you receive a new hearing date.'
      ],
      refs: [
        court('Master calendar hearings', '3-14'),
        court('Individual hearings', '3-15')
      ]
    },
    {
      title: 'Bond hearings',
      paragraphs: [
        'For a person in immigration custody, the first question is whether an immigration judge has authority to review release. A custody notice, an earlier removal order and records of the person’s entry can help identify which rules apply. Some people are subject to mandatory detention.',
        'When the judge can consider bond, the evidence may address public safety and whether the person is likely to attend future hearings. A relative offering housing can explain who lives at the address and how the person would get to court.',
        'Bond proceedings have a separate record. A letter submitted in the removal case may need to be submitted again for the bond hearing. If the person is released, the underlying court case still needs attention.'
      ],
      refs: [court('Immigration bond proceedings', '8-3')]
    }
  ],

  'nonimmigrant-visas': [
    {
      title: 'Tourist visas',
      paragraphs: [
        'A B-2 visitor visa may fit a temporary trip to see family, take a vacation or attend a family celebration. A plan to stay and take a job calls for a different review, even if a relative has offered a place to live.',
        'Consider a parent visiting Brooklyn for a graduation. The event date helps explain the timing. Information about who will pay for the trip and what commitments await the parent at home can help answer questions about the length of the visit.'
      ],
      refs: [state('Visitor visa requirements', 'tourism-visit/visitor.html')]
    },
    {
      title: 'Student visas',
      paragraphs: [
        'A university degree or an English language program generally falls under the F-1 category. Many vocational programs fall under M-1. An accepted student should confirm which program and school appear on the Form I-20 issued by the authorized school.',
        'The program’s cost and start date matter at the visa interview. Compare the figures on the I-20 with scholarship letters, family support and other funding. If the term is about to begin and the visa is still pending, ask the school about updating the start date.'
      ],
      refs: [state('Student visa process', 'study/student-visa.html')]
    },
    {
      title: 'Business visas',
      paragraphs: [
        'A B-1 business visitor can generally meet business associates, negotiate a contract or attend a professional conference. A contract negotiation and the work required to carry out the contract may call for different immigration permissions.',
        'For a trip that includes meetings and time at a client’s workplace, write down the planned activities for each day. Who will direct the work, where payment comes from and what you will deliver can help clarify whether a visitor visa fits the trip.'
      ],
      refs: [state('Permitted B-1 business activities', 'business/b-1-fact-sheet.html')]
    },
    {
      title: 'Investor visas',
      paragraphs: [
        'An E-2 treaty investor generally needs the nationality of an eligible treaty country and a substantial investment in a real, operating U.S. business. The applicant’s role in developing and directing the enterprise is part of the review.',
        'For a new neighborhood restaurant, a signed lease, equipment purchases and renovation invoices may show how much money has been committed. A bank balance alone leaves open whether the investor has actually put the funds at risk in the business.'
      ],
      refs: [
        state('Treaty investor requirements', 'employment/treaty-trader-investor-visa-e.html'),
        state('Countries with qualifying treaties', 'visa-information-resources/fees/treaty.html')
      ]
    }
  ],

  'immigration-appeals': [
    {
      title: 'Appeals',
      paragraphs: [
        'The Board of Immigration Appeals reviews many immigration judge decisions. A decision from U.S. Citizenship and Immigration Services may follow another process. Start by identifying who issued the decision, who has the right to appeal and where the appeal must be filed.',
        'For an appeal from an immigration judge to the Board, Form EOIR-26 asks for specific reasons. If the judge relied on an incorrect date, identify the date in the decision and the evidence that supports a different finding. Check when the Board must receive the filing before waiting for more records.'
      ],
      refs: [
        board('Appealing an immigration judge’s decision', '3-4'),
        uscis('Review of USCIS decisions', 'forms/all-forms/questions-and-answers-appeals-and-motions')
      ]
    },
    {
      title: 'Motions to reopen',
      paragraphs: [
        'A motion to reopen asks for another look at a case in light of new facts. In immigration court, the evidence generally must matter to the outcome and have been unavailable despite reasonable efforts at the earlier hearing.',
        'Suppose a witness has come forward since the hearing. A useful declaration explains what the witness personally observed. The motion should also explain when the information became available, why it could not have been presented earlier and which finding it could change.'
      ],
      refs: [court('Reopening an immigration court case', '4-7')]
    },
    {
      title: 'Motions to reconsider',
      paragraphs: [
        'A motion to reconsider identifies a factual or legal error in the decision using the record that was already before the decision-maker. For example, a decision might state that a particular document was missing even though the court had accepted it as an exhibit.',
        'An exhibit number, the relevant passage and a clear explanation of the error give the court something specific to review. A pending appeal can change which body has authority to act. Check the filing deadlines for each option immediately.'
      ],
      refs: [
        court('Reconsideration in immigration court', '4-8'),
        board('Reconsideration before the Board', '4-7')
      ]
    }
  ],

  'asylum': [
    {
      title: 'Asylum',
      paragraphs: [
        'An asylum claim generally must show past persecution or a well-founded fear of persecution connected to race, religion, nationality, political opinion or membership in a particular social group. What the person who threatened you said or did may help explain why you were targeted.',
        'When the harm came from a private individual or group, the government’s ability and willingness to protect you can matter. If you sought help, describe the response. If asking for help would have put you in greater danger, explain why.',
        'The usual filing deadline is one year after your last arrival in the United States. Certain changes in circumstances or extraordinary circumstances may allow a later filing. Seek advice promptly, even if you think the deadline has passed.'
      ],
      refs: [
        uscis('Asylum eligibility and filing questions', 'humanitarian/refugees-and-asylum/asylum/affirmative-asylum-frequently-asked-questions/questions-and-answers-affirmative-asylum-eligibility-and-applications')
      ]
    },
    {
      title: 'Humanitarian relief',
      paragraphs: [
        'For someone facing removal, withholding of removal and protection under the Convention Against Torture can raise different questions. A claim under the Convention focuses on the likelihood of torture and the role or acquiescence of public officials. A lawyer can examine these protections even when asylum may be unavailable.',
        'A survivor of certain crimes may have a separate option through U nonimmigrant status. The review includes the harm suffered and assistance to the authorities. A certification from an authorized official is generally required, so keep any case number or contact information you can safely retain.'
      ],
      refs: [
        justice('Protection from removal and torture', 'asylum-withholding-removal-convention-against-torture'),
        state('U visas for crime victims', 'other-visa-categories/visas-for-victims-of-criminal-activity.html')
      ]
    }
  ]
}
