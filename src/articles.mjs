import {reference} from './immigration.mjs'

const crashSources=[
  ['NYPD collision reports','https://www.nyc.gov/site/nypd/services/vehicles-property/reports.page'],
  ['New York no-fault questions','https://www.dfs.ny.gov/consumers/auto_insurance/nofault_faqs'],
  ['New York DMV crash report','https://dmv.ny.gov/forms/mv104.pdf']
]
export const articles=[
  {
    slug:'reading-a-hearing-notice',date:'2026-12-28',category:'Immigration',image:'courthouse',
    title:'The two notices in your immigration court file',
    intro:'A Notice to Appear and a hearing notice can arrive weeks apart. Keep both. Each tells you something the other may leave out.',
    sections:[
      ['Read the allegations first','On Form I-862, look for the numbered statements about identity, entry and immigration history. The government uses these statements to support a legal charge. List anything that seems wrong. A passport stamp, for instance, may show that an entry happened in a different year. Keep the original notice unmarked.'],
      ['Find the instructions for your appearance','A later hearing notice may supply or update a date, place or hearing format. Check the name and A-number on each page, especially if several relatives received mail. Keep the envelope. If two instructions conflict, contact the court or counsel promptly to confirm where and when to appear.'],
      ['Bring both to the first meeting','A master calendar hearing can set deadlines for evidence or applications. Our office can read the notices together and help identify which questions need answers before that hearing. Tell us about the nearest date when you call.']
    ],service:'master-calendar-hearings',refs:reference('nta master')
  },
  {
    slug:'two-year-green-card',date:'2026-12-21',category:'Immigration',image:'immigration',
    title:'A two-year green card is easy to misread',
    intro:'Two people can have the same expiration date on their green cards and need completely different filings. The category matters as much as the date.',
    sections:[
      ['Read the front of the card','Check the category, the date residence began and the expiration date together. A regular permanent resident may need a replacement card using Form I-90. Someone with marriage-based conditional residence generally needs a petition to remove conditions using Form I-751. Investor cases have separate rules.'],
      ['Think beyond the wedding day','When the question is whether a marriage was genuine, everyday records may be especially useful. A lease covering a move, a shared insurance policy or bills from different stages of the relationship can help show what life together looked like. If you lived apart, write down why and when.'],
      ['Discuss changes early','Separation, divorce, a spouse’s death or safety concerns can affect how a petition is filed. A waiver may be relevant. Bring the card and any filing receipts to Stanislav Ladnik for a review of the dates and the options that fit your circumstances.']
    ],service:'green-cards',refs:reference('renewal green')
  },
  {
    slug:'after-a-brooklyn-crash',date:'2026-12-14',category:'Personal injury',image:'injury',
    title:'After a Brooklyn crash, who needs which report?',
    intro:'A driver may leave a collision with a police report number and still have separate reporting or insurance tasks. Keep the different records together.',
    sections:[
      ['Start with the report number','Once everyone is safe and urgent medical needs are addressed, save the precinct, collision number and exact location. On a long road like Ocean Parkway, the cross street and direction of travel help distinguish one intersection from another. NYPD offers a way to request a copy of a collision report.'],
      ['Check your own filing obligations','New York also has a driver report, Form MV-104. Whether it applies depends on the circumstances of the crash. Check the DMV instructions promptly. A police officer’s involvement alone does not answer whether a driver has a separate duty to file.'],
      ['Keep insurance correspondence separate','No-fault benefits have their own notice requirements. Save claim numbers, adjuster letters and proof of anything submitted. If you were a passenger, note whose vehicle you were in. Our office can help identify which records go with which claim.']
    ],service:'car-accident-lawyer',refs:crashSources
  },
  {
    slug:'document-an-immigration-delay',date:'2026-12-07',category:'Federal litigation',image:'documents',
    title:'What to save when an immigration case stalls',
    intro:'A folder full of screen captures can still leave a gap in the story. A dated record of the last action on a case is often more useful.',
    sections:[
      ['Give each application its own timeline','A family petition and a work authorization application may be moving at different speeds. Start a separate list for each receipt number. Add the filing date, appointments, requests for evidence and the dates responses were delivered. Keep the proof of delivery with the response.'],
      ['Record the practical effect','If a delay affects a job, a family obligation or medical care, record the event and save the relevant correspondence. Describe what happened in concrete terms. A letter changing a start date tells the reader more than a general statement about financial strain.'],
      ['Ask what action is still required','Federal delay litigation depends in part on whether the agency has a specific duty to act. Time alone does not answer that question. Stanislav Ladnik can review the record and discuss the risks of pressing for a decision, including a possible denial.']
    ],service:'immigration-mandamus',refs:reference('duty delay')
  },
  {
    slug:'missing-work-after-a-crash',date:'2026-11-30',category:'Personal injury',image:'documents',
    title:'Keeping track of missed work after a car crash',
    intro:'A pay stub may show a smaller check without explaining why. Pairing work records with medical restrictions can help document lost earnings.',
    sections:[
      ['Write down what changed','Record the first missed shift, any reduced hours and the date you returned. If you went back on light duty, note which tasks you could no longer do. A delivery worker may be able to drive again before being cleared to lift packages.'],
      ['Match dates across records','Keep schedules, pay records and relevant medical notes. If you work for yourself, retain invoices, canceled bookings and earlier records of normal earnings. Keep originals and copies of any requests for verification.'],
      ['Watch for separate deadlines','New York no-fault claims can involve distinct deadlines for notice, medical expenses and earnings. Contact the insurer or a lawyer promptly rather than waiting for every document. The office can help organize the records and identify which questions an insurer has left unanswered.']
    ],service:'car-accident-lawyer',refs:[crashSources[1]]
  }
]
