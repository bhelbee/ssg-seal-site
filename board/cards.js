// Board study cards. Each card: topic, question, answer, source publication.
// Keep answers short and tied to a current publication. Add cards by adding rows.
window.BOARD_TOPICS = [
  { id: 'leadership', abbr: 'LD', name: 'Leadership', pub: 'ADP 6-22' },
  { id: 'counseling', abbr: 'CO', name: 'Counseling', pub: 'ATP 6-22.1' },
  { id: 'training', abbr: 'TR', name: 'Training', pub: 'FM 7-0' },
  { id: 'h2f', abbr: 'H2', name: 'H2F', pub: 'FM 7-22' },
  { id: 'drill', abbr: 'DC', name: 'Drill and ceremonies', pub: 'TC 3-21.5' },
  { id: 'uniform', abbr: 'WA', name: 'Wear and appearance', pub: 'AR 670-1' },
  { id: 'command', abbr: 'CP', name: 'Command policy', pub: 'AR 600-20' },
  { id: 'promotions', abbr: 'PR', name: 'Promotions', pub: 'AR 600-8-19' },
  { id: 'army', abbr: 'AR', name: 'The Army and history', pub: 'ADP 1' },
  { id: 'fitness', abbr: 'FT', name: 'AFT and body composition', pub: 'FM 7-22' },
  { id: 'evals', abbr: 'EV', name: 'NCOERs', pub: 'AR 623-3' },
  { id: 'awards', abbr: 'AW', name: 'Awards', pub: 'AR 600-8-22' },
  { id: 'customs', abbr: 'CC', name: 'Customs and courtesies', pub: 'AR 600-25' },
  { id: 'ops', abbr: 'TL', name: 'Troop leading and orders', pub: 'FM 5-0' },
  { id: 'firstaid', abbr: 'FA', name: 'First aid (TCCC)', pub: 'TC 4-02.1' },
  { id: 'landnav', abbr: 'LN', name: 'Land navigation', pub: 'TC 3-25.26' },
  { id: 'ucmj', abbr: 'UC', name: 'UCMJ', pub: 'MCM' }
];

window.BOARD_CARDS = [
  // Leadership
  { t: 'leadership', q: 'How does ADP 6-22 define leadership?', a: 'The activity of influencing people by providing purpose, direction, and motivation to accomplish the mission and improve the organization.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'Name the seven Army Values.', a: 'Loyalty, Duty, Respect, Selfless Service, Honor, Integrity, Personal Courage (LDRSHIP).', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What are the three leader attributes in the Army leadership requirements model?', a: 'Character, Presence, and Intellect.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What are the three leader competency categories?', a: 'Leads, Develops, and Achieves.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What are the three levels of leadership?', a: 'Direct, organizational, and strategic.', pub: 'ADP 6-22' },
  // Counseling
  { t: 'counseling', q: 'What form is used to record developmental counseling?', a: 'DA Form 4856, Developmental Counseling Form.', pub: 'ATP 6-22.1' },
  { t: 'counseling', q: 'What are the three types of developmental counseling?', a: 'Event, performance, and professional growth counseling.', pub: 'ATP 6-22.1' },
  { t: 'counseling', q: 'What are the four stages of the counseling process?', a: 'Identify the need, prepare, conduct the session, and follow up.', pub: 'ATP 6-22.1' },
  { t: 'counseling', q: 'What are the three counseling approaches?', a: 'Nondirective, directive, and combined.', pub: 'ATP 6-22.1' },
  // Training
  { t: 'training', q: 'What four steps of the operations process does the Army use to manage training?', a: 'Plan, prepare, execute, and assess.', pub: 'FM 7-0' },
  { t: 'training', q: 'What is the crawl-walk-run approach?', a: 'Training that builds from basic, slower-paced events to full-speed performance under realistic conditions.', pub: 'FM 7-0' },
  // H2F
  { t: 'h2f', q: 'What are the five readiness domains of H2F?', a: 'Physical, nutritional, mental, spiritual, and sleep readiness.', pub: 'FM 7-22' },
  { t: 'h2f', q: 'What does H2F stand for?', a: 'Holistic Health and Fitness.', pub: 'FM 7-22' },
  // Drill
  { t: 'drill', q: 'What are the two parts of most drill commands?', a: 'The preparatory command and the command of execution.', pub: 'TC 3-21.5' },
  { t: 'drill', q: 'What is the length of a step and the cadence in quick time?', a: '30 inches, at 120 steps per minute.', pub: 'TC 3-21.5' },
  { t: 'drill', q: 'What is the length of a step and the cadence in double time?', a: '30 inches, at 180 steps per minute.', pub: 'TC 3-21.5' },
  // Uniform
  { t: 'uniform', q: 'Which two publications govern the wear and appearance of Army uniforms?', a: 'AR 670-1 (the policy) and DA PAM 670-1 (the how-to guide).', pub: 'AR 670-1' },
  // Command policy
  { t: 'command', q: 'What is the NCO support channel?', a: 'A channel that parallels and reinforces the chain of command, running from the CSM down through the NCO ranks.', pub: 'AR 600-20' },
  { t: 'command', q: 'What does the commander’s open door policy allow?', a: 'Soldiers can bring matters to the commander, normally after first using the chain of command.', pub: 'AR 600-20' },
  // Promotions
  { t: 'promotions', q: 'Which regulation covers enlisted promotions and reductions?', a: 'AR 600-8-19.', pub: 'AR 600-8-19' },
  { t: 'promotions', q: 'What kind of promotion system is used for SGT and SSG?', a: 'Semi-centralized.', pub: 'AR 600-8-19' },
  // Army and creeds
  { t: 'army', q: 'When is the Army’s birthday?', a: 'June 14, 1775.', pub: 'ADP 1' },
  { t: 'army', q: 'What is the first line of the NCO Creed?', a: '“No one is more professional than I.”', pub: 'TC 7-22.7' },
  { t: 'army', q: 'What is the first line of the Soldier’s Creed?', a: '“I am an American Soldier.”', pub: 'TC 7-21.13' },
  // ---- Added 2026-12-16. Checked against current editions where possible. ----
  // Leadership
  { t: 'leadership', q: 'What are the components of the Character attribute?', a: 'The Army Values, empathy, the Warrior Ethos and Service Ethos, discipline, and humility.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What are the components of the Presence attribute?', a: 'Military and professional bearing, fitness, confidence, and resilience.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What are the components of the Intellect attribute?', a: 'Mental agility, sound judgment, innovation, interpersonal tact, and expertise.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What competencies fall under Leads?', a: 'Leads others, builds trust, extends influence beyond the chain of command, leads by example, and communicates.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What competencies fall under Develops?', a: 'Creates a positive environment, prepares self, develops others, and stewards the profession.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What competency falls under Achieves?', a: 'Gets results.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What are the two communities of the Army Profession?', a: 'The Profession of Arms and the Army Civilian Corps.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What are the five essential characteristics of the Army Profession?', a: 'Trust, honorable service, military expertise, stewardship, and esprit de corps.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'What are the seven principles of mission command?', a: 'Competence, mutual trust, shared understanding, commander’s intent, mission orders, disciplined initiative, and risk acceptance.', pub: 'ADP 6-0' },
  { t: 'leadership', q: 'Define Loyalty.', a: 'Bear true faith and allegiance to the U.S. Constitution, the Army, your unit and other Soldiers.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'Define Selfless Service.', a: 'Put the welfare of the Nation, the Army and your subordinates before your own.', pub: 'ADP 6-22' },
  { t: 'leadership', q: 'Define Personal Courage.', a: 'Face fear, danger or adversity, physical or moral.', pub: 'ADP 6-22' },
  // Counseling
  { t: 'counseling', q: 'Name some types of event-oriented counseling.', a: 'Specific instances of superior or substandard performance, reception and integration, crisis, referral, promotion, and separation counseling.', pub: 'ATP 6-22.1' },
  { t: 'counseling', q: 'What are the qualities of an effective counselor?', a: 'Respect for subordinates, self-awareness and cultural awareness, credibility, and empathy.', pub: 'ATP 6-22.1' },
  { t: 'counseling', q: 'What does performance counseling focus on?', a: 'Reviewing a Soldier’s duty performance over a period and setting goals and standards for the next period.', pub: 'ATP 6-22.1' },
  { t: 'counseling', q: 'What does professional growth counseling focus on?', a: 'Planning to reach individual and professional goals, including career path and education.', pub: 'ATP 6-22.1' },
  { t: 'counseling', q: 'In nondirective counseling, who does most of the talking?', a: 'The Soldier. The leader listens and guides the Soldier to find their own solution.', pub: 'ATP 6-22.1' },
  // Training
  { t: 'training', q: 'Who is the unit’s primary trainer?', a: 'The commander. NCOs train individuals, crews and small teams.', pub: 'FM 7-0' },
  { t: 'training', q: 'What does METL stand for?', a: 'Mission-essential task list.', pub: 'FM 7-0' },
  { t: 'training', q: 'What are the training proficiency ratings?', a: 'T (fully trained), T- (trained), P (practiced), P- (marginally practiced), and U (untrained).', pub: 'FM 7-0' },
  { t: 'training', q: 'What are the eight steps of the 8-step training model?', a: 'Plan the training, train and certify leaders, recon the site, issue the plan, rehearse, execute, evaluate (AAR), and retrain.', pub: 'FM 7-0' },
  { t: 'training', q: 'What four questions does an after action review answer?', a: 'What was supposed to happen, what happened, why it happened, and what to sustain or improve next time.', pub: 'FM 7-0' },
  { t: 'training', q: 'What system do units now use to plan and track training?', a: 'ATIS Training. The Army Training Network has guides for it.', pub: 'FM 7-0' },
  // H2F
  { t: 'h2f', q: 'What is the purpose of H2F?', a: 'To improve Soldier readiness and lethality and reduce injuries by training the whole Soldier: physical and non-physical domains.', pub: 'FM 7-22' },
  { t: 'h2f', q: 'Which H2F domain covers fueling and hydration?', a: 'Nutritional readiness.', pub: 'FM 7-22' },
  // Fitness (AFT, body composition)
  { t: 'fitness', q: 'What are the five events of the Army Fitness Test (AFT)?', a: 'Three-repetition maximum deadlift, hand-release push-up, sprint-drag-carry, plank, and two-mile run.', pub: 'FM 7-22' },
  { t: 'fitness', q: 'When did the AFT become the Army’s test of record?', a: 'June 1, 2025, with phased implementation.', pub: 'FM 7-22' },
  { t: 'fitness', q: 'What is the AFT combat standard?', a: 'For the 21 combat MOSs: sex-neutral, at least 60 points per event and 350 total.', pub: 'FM 7-22' },
  { t: 'fitness', q: 'What is the AFT general standard?', a: 'For combat-enabling specialties: normed by sex and age, at least 60 points per event and 300 total.', pub: 'FM 7-22' },
  { t: 'fitness', q: 'What regulation covers the Army Body Composition Program (ABCP)?', a: 'AR 600-9, as updated by Army directives.', pub: 'AR 600-9' },
  { t: 'fitness', q: 'What body composition screening measure did the Army adopt in 2026?', a: 'Waist-to-height ratio. Under 0.55 passes; 0.55 or higher gets a confirmation test.', pub: 'AR 600-9' },
  // Drill
  { t: 'drill', q: 'What are the four rest positions at the halt?', a: 'Parade rest, stand at ease, at ease, and rest.', pub: 'TC 3-21.5' },
  { t: 'drill', q: 'In which rest position may you talk?', a: 'Rest (unless otherwise directed).', pub: 'TC 3-21.5' },
  { t: 'drill', q: 'How long is a half step, side step, or back step?', a: '15 inches.', pub: 'TC 3-21.5' },
  { t: 'drill', q: 'What are the two formations for a squad or platoon?', a: 'Line and column.', pub: 'TC 3-21.5' },
  { t: 'drill', q: 'What are the three intervals used in drill?', a: 'Normal, close, and double.', pub: 'TC 3-21.5' },
  { t: 'drill', q: 'Name three combined commands.', a: 'FALL IN, AT EASE, and REST. The preparatory command and command of execution are combined.', pub: 'TC 3-21.5' },
  { t: 'drill', q: 'From the halt, which foot do you step off with in quick time?', a: 'The left foot (except for right step).', pub: 'TC 3-21.5' },
  // Uniform
  { t: 'uniform', q: 'Which 2025 directive updated appearance, grooming and body composition standards?', a: 'Army Directive 2025-18. Soldiers had 30 days to comply.', pub: 'AR 670-1' },
  { t: 'uniform', q: 'Who enforces appearance and grooming standards?', a: 'Commanders, supported by NCOs. Every leader corrects deficiencies on the spot.', pub: 'AR 670-1' },
  // Command policy
  { t: 'command', q: 'Who is the senior enlisted advisor to the commander?', a: 'The command sergeant major (or senior NCO) of the unit.', pub: 'AR 600-20' },
  { t: 'command', q: 'What are the two SHARP reporting options for sexual assault?', a: 'Restricted and unrestricted reporting.', pub: 'AR 600-20' },
  { t: 'command', q: 'Does AR 600-20 allow hazing or bullying?', a: 'No. Both are prohibited, on or off duty, and leaders must prevent and report them.', pub: 'AR 600-20' },
  { t: 'command', q: 'When are relationships between Soldiers of different ranks prohibited?', a: 'When they compromise the chain of command, cause partiality or unfairness, involve using rank for personal gain, or hurt discipline or morale.', pub: 'AR 600-20' },
  { t: 'command', q: 'What is the purpose of the chain of command?', a: 'To pass orders and information down and up, and to hold leaders responsible for everything their unit does or fails to do.', pub: 'AR 600-20' },
  // Promotions
  { t: 'promotions', q: 'Which ranks are promoted through the decentralized system?', a: 'PV2 through SPC.', pub: 'AR 600-8-19' },
  { t: 'promotions', q: 'Which ranks are promoted through the centralized system?', a: 'SFC through SGM, by HQDA selection boards.', pub: 'AR 600-8-19' },
  { t: 'promotions', q: 'What is the maximum number of promotion points for SGT and SSG?', a: '800.', pub: 'AR 600-8-19' },
  { t: 'promotions', q: 'What record should you review in IPPS-A before a board?', a: 'Your Soldier Talent Profile (STP).', pub: 'AR 600-8-19' },
  // NCOERs
  { t: 'evals', q: 'Which regulation covers the Evaluation Reporting System?', a: 'AR 623-3, with procedures in DA PAM 623-3.', pub: 'AR 623-3' },
  { t: 'evals', q: 'Which NCOER form is used for SGTs?', a: 'DA Form 2166-9-1.', pub: 'AR 623-3' },
  { t: 'evals', q: 'Which NCOER form is used for SSG through 1SG/MSG?', a: 'DA Form 2166-9-2.', pub: 'AR 623-3' },
  { t: 'evals', q: 'Which NCOER form is used for CSM/SGM?', a: 'DA Form 2166-9-3.', pub: 'AR 623-3' },
  { t: 'evals', q: 'Who is in an NCOER rating chain?', a: 'The rater, the senior rater, and the reviewer.', pub: 'AR 623-3' },
  { t: 'evals', q: 'When must NCOER counseling happen?', a: 'Initial counseling within the first 30 days of the rating period, then at least quarterly.', pub: 'DA PAM 623-3' },
  { t: 'evals', q: 'What form is used for NCOER support and counseling?', a: 'DA Form 2166-9-1A, the NCOER Support Form.', pub: 'DA PAM 623-3' },
  // Awards
  { t: 'awards', q: 'Which regulation covers military awards?', a: 'AR 600-8-22.', pub: 'AR 600-8-22' },
  { t: 'awards', q: 'What is the nation’s highest military award?', a: 'The Medal of Honor.', pub: 'AR 600-8-22' },
  { t: 'awards', q: 'Put these in order from highest to lowest: ARCOM, AAM, MSM.', a: 'Meritorious Service Medal, Army Commendation Medal, Army Achievement Medal.', pub: 'AR 600-8-22' },
  { t: 'awards', q: 'What earns the Army Good Conduct Medal?', a: 'Three years of continuous, honorable active federal service.', pub: 'AR 600-8-22' },
  { t: 'awards', q: 'What earns the Purple Heart?', a: 'Being wounded or killed as a result of enemy action.', pub: 'AR 600-8-22' },
  { t: 'awards', q: 'What form is used to recommend an award?', a: 'DA Form 638.', pub: 'AR 600-8-22' },
  // Customs and courtesies
  { t: 'customs', q: 'Who do enlisted Soldiers salute?', a: 'Commissioned officers and warrant officers.', pub: 'AR 600-25' },
  { t: 'customs', q: 'At what distance should you salute an officer?', a: 'At about six paces, or at the nearest point of approach if they will not come that close.', pub: 'TC 3-21.5' },
  { t: 'customs', q: 'What do you do outdoors in uniform when the National Anthem plays?', a: 'Face the flag (or the music), and salute from the first note until the last.', pub: 'AR 600-25' },
  { t: 'customs', q: 'What is the Army’s motto?', a: '“This We’ll Defend.”', pub: 'ADP 1' },
  { t: 'customs', q: 'Which regulation covers flags, guidons and streamers?', a: 'AR 840-10.', pub: 'AR 840-10' },
  // Troop leading and orders
  { t: 'ops', q: 'What are the eight troop leading procedures?', a: 'Receive the mission, issue a warning order, make a tentative plan, initiate movement, conduct reconnaissance, complete the plan, issue the order, supervise and refine.', pub: 'FM 5-0' },
  { t: 'ops', q: 'What are the five paragraphs of an OPORD?', a: 'Situation, mission, execution, sustainment, and command and signal.', pub: 'FM 5-0' },
  { t: 'ops', q: 'What does METT-TC (I) stand for?', a: 'Mission, enemy, terrain and weather, troops and support available, time available, civil considerations, and informational considerations.', pub: 'FM 5-0' },
  { t: 'ops', q: 'What does OAKOC stand for?', a: 'Observation and fields of fire, avenues of approach, key terrain, obstacles, and cover and concealment.', pub: 'FM 5-0' },
  { t: 'ops', q: 'What does a SALUTE report cover?', a: 'Size, activity, location, unit, time, and equipment.', pub: 'FM 5-0' },
  { t: 'ops', q: 'What is the one-third, two-thirds rule?', a: 'Leaders use no more than a third of the available time to plan, leaving two-thirds for subordinates.', pub: 'FM 5-0' },
  { t: 'ops', q: 'What are the five steps of risk management?', a: 'Identify hazards, assess hazards, develop controls and make decisions, implement controls, and supervise and evaluate.', pub: 'ATP 5-19' },
  // First aid
  { t: 'firstaid', q: 'What are the three phases of Tactical Combat Casualty Care?', a: 'Care under fire, tactical field care, and tactical evacuation care.', pub: 'TC 4-02.1' },
  { t: 'firstaid', q: 'What does MARCH stand for in TCCC?', a: 'Massive hemorrhage, airway, respiration, circulation, and hypothermia and head injury.', pub: 'TC 4-02.1' },
  { t: 'firstaid', q: 'Under fire, where do you place a tourniquet if you can’t see the wound?', a: 'High and tight on the injured limb.', pub: 'TC 4-02.1' },
  { t: 'firstaid', q: 'What is line 1 of a 9-line MEDEVAC request?', a: 'The location of the pickup site.', pub: 'ATP 4-02.2' },
  // Land navigation
  { t: 'landnav', q: 'What are the five major terrain features?', a: 'Hill, saddle, valley, ridge, and depression.', pub: 'TC 3-25.26' },
  { t: 'landnav', q: 'What are the three minor and two supplementary terrain features?', a: 'Minor: draw, spur, cliff. Supplementary: cut and fill.', pub: 'TC 3-25.26' },
  { t: 'landnav', q: 'What do the colors on a military map mean?', a: 'Black: man-made features. Red-brown: cultural and relief features. Blue: water. Green: vegetation. Brown: contours and elevation.', pub: 'TC 3-25.26' },
  { t: 'landnav', q: 'How do you read a grid coordinate?', a: 'Right, then up.', pub: 'TC 3-25.26' },
  { t: 'landnav', q: 'What are the three norths?', a: 'True north, magnetic north, and grid north.', pub: 'TC 3-25.26' },
  { t: 'landnav', q: 'How precise is an eight-digit grid?', a: 'Within 10 meters. A six-digit grid is within 100 meters.', pub: 'TC 3-25.26' },
  // UCMJ
  { t: 'ucmj', q: 'What is an Article 15?', a: 'Nonjudicial punishment imposed by a commander.', pub: 'MCM' },
  { t: 'ucmj', q: 'What does Article 31 protect?', a: 'The right against self-incrimination. Soldiers must be advised of their rights before questioning as suspects.', pub: 'MCM' },
  { t: 'ucmj', q: 'What are the three types of courts-martial?', a: 'Summary, special, and general.', pub: 'MCM' },
  { t: 'ucmj', q: 'Which article covers absence without leave (AWOL)?', a: 'Article 86.', pub: 'MCM' },
  { t: 'ucmj', q: 'Which article covers failure to obey an order or regulation?', a: 'Article 92.', pub: 'MCM' },
  { t: 'ucmj', q: 'Which article covers insubordinate conduct toward an NCO?', a: 'Article 91.', pub: 'MCM' },
  // The Army and history
  { t: 'army', q: 'What is the Army’s mission?', a: 'To deploy, fight and win our Nation’s wars by providing ready, prompt and sustained land dominance by Army forces across the full spectrum of conflict as part of the Joint Force.', pub: 'ADP 1' },
  { t: 'army', q: 'When is the NCO Corps’ birthday?', a: 'June 14, 1775, the same day as the Army.', pub: 'TC 7-22.7' },
  { t: 'army', q: 'Who wrote the Army’s first drill manual, the “Blue Book”?', a: 'Baron Friedrich von Steuben, at Valley Forge (1779).', pub: 'TC 7-22.7' },
  { t: 'army', q: 'Who was the first Sergeant Major of the Army?', a: 'SMA William O. Wooldridge (1966).', pub: 'TC 7-22.7' },
  { t: 'army', q: 'What is FM 1?', a: '“The Army: A Primer to Our Profession of Arms,” released in May 2025 for new sergeants and lieutenants.', pub: 'FM 1' },
  { t: 'army', q: 'What publication is The NCO Guide?', a: 'TC 7-22.7, updated in 2025.', pub: 'TC 7-22.7' },
  { t: 'army', q: 'What publication is The Soldier’s Guide?', a: 'TC 7-21.13, revised in September 2025.', pub: 'TC 7-21.13' }
];
