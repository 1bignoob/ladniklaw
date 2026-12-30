import {immigrationServices,federal} from './immigration.mjs'
// Public-facing descriptions are rewritten from the firm's practice and contact pages.
// Dates, filing fees and outcomes should never be inferred for an individual client.
export const firm = {
  name: 'The Law Office of Stanislav Ladnik, P.C.',
  phone: '(718) 362-3111', tel: '+17183623111', email: 'LadnikLaw@gmail.com',
  street: '1620A Voorhies Avenue', city: 'Brooklyn', state: 'NY', zip: '11235',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=1620A%20Voorhies%20Avenue%2C%20Brooklyn%2C%20NY%2011235',
  languages: ['Russian', 'Ukrainian', 'Serbian', 'Croatian', 'Montenegrin', 'Bosnian', 'French', 'Polish'],
  socials: {
    LinkedIn: 'https://www.linkedin.com/in/stanislav-ladnik-40280419/',
    Instagram: 'https://www.instagram.com/ladniklawyer/',
    Facebook: 'https://www.facebook.com/personalinjurybrooklyn'
  }
}

export const groups = {
  federal,
  immigration: {
    name: 'Immigration Law', title: 'Brooklyn Immigration Lawyer', image: 'immigration', icon: 'passport',
    description:'Explore family immigration, green cards, work permits, citizenship, asylum and immigration court defense with Stanislav Ladnik in Brooklyn.',
    intro:'Whether you are bringing family together, applying for citizenship or preparing for court, start with the next decision you face. Our Brooklyn office helps individuals and families work through each step.',
    heading:'Find help with your immigration case',
    note:'Share your next appointment or hearing date when you call. Bring notices, receipts and any prior decisions so we can identify what needs attention first.'
  },
  injury: {
    name: 'Personal Injury', title: 'Brooklyn Personal Injury Lawyer', image: 'injury', icon: 'scales',
    description: 'Speak with a Brooklyn personal injury attorney about a car or truck crash, a fall, a medical injury or a death in the family. Free initial consultations.',
    intro: 'An injury can mean missed paychecks, medical bills and calls from insurers. We help New Yorkers understand their options and pursue a claim while they focus on recovery.',
    heading: 'What happened?',
    note: 'For injury cases, the office works on a contingency fee. The attorney’s fee depends on a recovery. Ask how case expenses and the fee will be handled under your agreement. Your first consultation is free.'
  }
}

export const services = [
  ...immigrationServices,
  {
    group:'injury', slug:'car-accident-lawyer', description:'Injured in a Brooklyn crash? Ladnik Law can review no-fault notices, collision reports, insurance letters and missed work. Free initial consultation.', name:'Car Accidents', title:'Brooklyn Car Accident Lawyer',
    short:'Collisions involving drivers, passengers, cyclists or pedestrians.',
    intro:'After a crash in New York, you may hear from several insurers while you’re still arranging treatment. Our office can review the accident, coverage and paperwork with you.',
    heading:'Sorting out the insurance paperwork',
    body:'An application for New York no-fault benefits and a claim against a driver involve different questions. We can look at which insurer received notice, the treatment you’ve needed and any time you’ve been unable to work.',
    next:'A report number, a photo of an intersection or the name of a witness can help reconstruct what happened. If an insurer sent a denial or asked you to sign a release, bring the full letter. Insurance deadlines can be short.',
    bring:['The police report or incident number, if available','Insurance letters, claim numbers and photos of the scene','Treatment records, bills and a record of missed work'],
    question:'Where can I find a New York City crash report?',answer:'The NYPD provides a collision report portal and explains when to contact a precinct or the DMV. If you do not have the report yet, you can still call the office.',
    source:['NYPD collision reports','https://www.nyc.gov/site/nypd/services/vehicles-property/reports.page'],
    extra:['New York insurance claims guide','https://www.dfs.ny.gov/consumers/auto_insurance/filing_claims_under_your_own_policy']
  },
  {
    group:'injury', slug:'truck-accident-lawyer', description:'After a commercial truck crash in Brooklyn, get help identifying carriers, documenting injuries and reviewing insurance letters. Free first consultation.', name:'Truck Accidents', title:'Brooklyn Truck Accident Lawyer',
    short:'Crashes involving delivery vehicles, commercial trucks and tractor-trailers.',
    intro:'After a collision with a commercial vehicle, the driver, truck owner and carrier may all have different records. We can help identify who was involved and which evidence matters.',
    heading:'Finding the records behind a truck crash',
    body:'A logo on a trailer may identify a different business from the one operating the truck. Details such as a carrier number, license plate or delivery address can help trace the vehicle and the companies involved.',
    next:'Depending on the vehicle and the circumstances, dispatch records, maintenance history, electronic logs or camera footage may help explain the moments leading up to impact. We’ll discuss which records to request and how to document the effects of the crash on your work and daily life.',
    bring:['Photos of identifying numbers, plates or company markings','The crash location, time and any witness details','Letters from insurers, employers or the trucking company'],
    question:'What if I only know the name on the truck?',answer:'Start with what you remember. A partial company name, a delivery location and the approximate time can help us identify the next records to look for.',
    source:['NYPD collision report information','https://www.nyc.gov/site/nypd/services/vehicles-property/reports.page']
  },
  {
    group:'injury', slug:'slip-and-fall-lawyer', description:'Talk to a Brooklyn slip and fall lawyer about unsafe stairs, sidewalks or floors. See what photos and incident information can help at your first meeting.', name:'Slip & Fall Accidents', title:'Brooklyn Slip and Fall Lawyer',
    short:'Falls on unsafe stairs, sidewalks, store floors and other property.',
    intro:'A broken step can be repaired and a wet floor can dry before anyone returns to the scene. A first conversation focuses on exactly where you fell and what you noticed.',
    heading:'The condition of the property',
    body:'An important question is who was responsible for the area. For example, a store entrance, an apartment stairway and a public sidewalk may each involve different people or entities. We’ll discuss how the hazard arose and what anyone knew about it before the fall.',
    next:'Photographs taken close in time, reports to a building manager and nearby video may add context. If the location may involve a public agency, tell us early so that we can check for time-sensitive notice requirements.',
    bring:['The precise location and a description of the hazard','Photographs, witness details or a report made to the property manager','A record of treatment, expenses and changes to your daily routine'],
    question:'What if nobody completed an incident report?',answer:'You can still discuss the fall. Tell us who was present and whether you spoke to an employee, a neighbor or a building manager afterwards.',
    source:['New York court decision on unsafe property conditions','https://www.nycourts.gov/Reporter/3dseries/2022/2022_50863.htm']
  },
  {
    group:'injury', slug:'wrongful-death-lawyer', description:'Talk with a Brooklyn wrongful death lawyer about a family loss, estate representation and the documents that can help at a free consultation.', name:'Wrongful Death', title:'Brooklyn Wrongful Death Lawyer',
    short:'Guidance for families after a death that may have been preventable.',
    intro:'When someone close to you dies unexpectedly, even simple paperwork can feel overwhelming. We can talk through what happened and who can act on behalf of the estate.',
    heading:'A first conversation for your family',
    body:'In New York, a wrongful death action is brought by a duly appointed personal representative of the person who died. We can discuss whether someone has already been appointed and how that affects the next steps.',
    next:'We’ll listen to the account your family has been given, identify questions that remain unanswered and discuss the financial support and services your loved one provided. It is fine to call before you have gathered the records.',
    bring:['Any incident, police or hospital records you already have','Estate papers, if a representative has been appointed','Information about family support, funeral expenses and related bills'],
    question:'Can I call if our family has no estate representative yet?',answer:'Yes. Tell the office what has happened so far, including whether a will has been found or anyone has contacted a court. The attorney can discuss what still needs attention.',
    source:['New York law on wrongful death actions','https://www.nysenate.gov/legislation/laws/EPT/5-4.1']
  },
  {
    group:'injury', slug:'medical-malpractice', description:'Discuss a possible medical injury with a Brooklyn lawyer. Learn which records can help explain your diagnosis, treatment and follow-up care.', name:'Medical Malpractice', title:'Medical Malpractice Lawyer in Brooklyn',
    short:'A review of concerns about a diagnosis, treatment or follow-up care.',
    intro:'If you believe medical care caused an injury, a careful review starts with the sequence of appointments, tests and treatment. Our office can discuss what you know and what remains unclear.',
    heading:'Understanding the course of care',
    body:'In a medical malpractice case, a central question is whether a departure from accepted medical practice caused harm. A disappointing outcome alone does not answer that question. Records from more than one provider may be needed to understand the sequence of events.',
    next:'We can start with the symptoms you reported, what you were told and when something changed. If you received follow-up care elsewhere, the timing and findings of that visit can help fill in gaps in the record.',
    bring:['Names of providers and treatment locations','Test results, discharge instructions and follow-up notes already available','A short timeline of changes in your condition and their effects'],
    question:'Do I need my full medical chart to call?',answer:'No. The names of the facilities and the approximate dates of care are enough to start a conversation about which records may be useful.',
    source:['New York court decision on medical malpractice','https://www.nycourts.gov/reporter/3dseries/2025/2025_51221.htm']
  }
]

export const locations = [
  {
    slug:'brooklyn',name:'Brooklyn', label:'Brooklyn office', county:'Kings County', address:'141 Livingston Street, Brooklyn, NY 11201',
    intro:'Meet with our team in Sheepshead Bay about a personal injury or an immigration matter. The office is at 1620A Voorhies Avenue in Brooklyn.',
    title:'Visiting the Sheepshead Bay office',
    body:'Call to arrange a time and let us know if you’d like to speak in a particular language. If you travel by subway, check current service to Sheepshead Bay on the B or Q before you leave.',
    note:'If you were hurt on a Brooklyn sidewalk, it can help to identify the closest building number or cross street. For an immigration appointment, bring any notices with deadlines or interview dates so we can review them first.',
    resource:['Plan your trip with the MTA','https://www.mta.info/'],
    district:'2nd',path:'kings'
  },
  {
    slug:'queens', description:'Call our Brooklyn office from Queens for help with family immigration or injury claims. Find Queens County Civil Court details and local crash report resources.',name:'Queens',label:'Queens service area',county:'Queens County',address:'89-17 Sutphin Boulevard, Jamaica, NY 11435',
    intro:'Queens residents can call our Brooklyn office to discuss an injury, a family immigration question or an upcoming appointment before making the trip to Sheepshead Bay.',
    title:'Preparing for a call from Queens',
    body:'If you were hurt in a collision near a Queens intersection, write down the exact street, avenue and direction of travel. A report number or the name of the precinct can make it easier to identify the right collision report.',
    note:'For a family visa question, it helps to know where each relative lives now and whether anyone has already filed a petition. Tell us if an appointment or agency response date is approaching.',
    resource:['Find an NYPD collision report','https://www.nyc.gov/site/nypd/services/vehicles-property/reports.page'],
    district:'11th',path:'queens'
  },
  {
    slug:'manhattan', description:'Immigration and injury consultations for Manhattan residents through our Brooklyn office. Find New York County Civil Court directions and contact information.',name:'Manhattan',label:'Manhattan service area',county:'New York County',address:'111 Centre Street, New York, NY 10013',
    intro:'If you live or work in Manhattan, call our Brooklyn office about an immigration notice, a crash or a fall. We can discuss what to bring before arranging a visit.',
    title:'Reading a Manhattan court notice',
    body:'Manhattan court documents often say “New York County.” Several courthouses are close together around Foley Square. Check the street address, floor and room on your own notice before traveling.',
    note:'A federal immigration appointment and a state civil court appearance are different matters. If you’re calling about a letter, keep the first page handy so we can identify the agency or court that sent it and the date listed.',
    resource:['Manhattan civil courthouse directions','https://www.nycourts.gov/courts/new-york-county-supreme-court-civil-term/facilities-directions'],
    district:'1st',path:'new-york'
  }
]

export const faqs = [
  ['How much does a consultation cost?', 'Your first consultation is free. Call (718) 362-3111 to arrange a time and tell the office whether you’re calling about an injury or immigration.'],
  ['What should I bring to the first meeting?', 'For an immigration matter, bring any agency letters and earlier applications. For an injury, bring reports, photographs and insurance correspondence you already have. You can call before you have all your documents.'],
  ['Which languages does Stanislav Ladnik speak?', 'In addition to English, he speaks Russian, Ukrainian, Serbian, Croatian, Montenegrin, Bosnian, French and Polish. He is a certified New York State court interpreter in Russian and Ukrainian.'],
  ['How do personal injury fees work?', 'The office handles personal injury matters on a contingency basis. The attorney’s fee depends on recovering compensation. Ask about expenses and the terms of the written agreement before you sign. Immigration fees are discussed separately.'],
  ['Can I contact the office if I live outside Brooklyn?', 'Yes. The office is in Sheepshead Bay and serves clients across New York City. Call first to discuss your situation and arrange a consultation.'],
  ['What if I have a deadline or court date?', 'Tell the office the date when you call and keep the notice with you. An inquiry does not extend any deadline or create an attorney-client relationship.']
]
