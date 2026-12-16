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
  { id: 'army', abbr: 'AR', name: 'The Army and creeds', pub: 'ADP 1' }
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
  { t: 'army', q: 'What is the first line of the Soldier’s Creed?', a: '“I am an American Soldier.”', pub: 'TC 7-21.13' }
];
