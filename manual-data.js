/* Estus Training Hub: the catalogue. The one list of every item and how it is classified.
   Change a title, call number, subject or reading list here and the top bar, search,
   catalogue home, browse page, catalogue records and shelf neighbours all follow.

   P[slug]:    t title, f file, d summary (one line), k format (Guide, Tool, Builder, Map, Handout, Library),
               w audience (comma list), hide (kept off the catalogue)
   CAT[slug]:  [call number, subject headings]. Call numbers use the Estus Classification below.
               Subject headings come only from SUBJECTS (controlled vocabulary). Two or three per item.
   CLASSES:    the Estus Classification: main classes (n, range, t, d) and their divisions (n, t, d, p in shelf order).
               Each item sits in one division only. Its call number decides its spot on the shelf.
   LISTS:      reading lists. Curated, in reading order, with ticks. Each step is one item or several.
   ACC:        accession date (when the item joined the collection).
   TOOLS:      what sits On your desk until someone pins their own.
   REV:        new acquisitions and changes, newest first. Plain words, no em-dashes. */
(function () {
var P = {
  journey:{t:'Client Journey Checklist',f:'journey.html',k:'Tool',d:'Track a client from referral to the 12-month review, and why each stop is part of the therapy.',w:'Clinicians, Ops'},
  nurture:{t:'What to Send',f:'nurture.html',k:'Tool',d:'Every text and email for online OT, first enquiry to signed. Fill once, copy and send.',w:'Clinicians, Ops'},
  welcome:{t:'Welcome Call',f:'welcome.html',k:'Guide',d:'Run the free 15 minute call with CLOSER. What to say, the usual worries, the peer review scorecard.',w:'Clinicians'},
  assessments:{t:'Assessment Atlas',f:'assessments.html',k:'Map',d:'40 assessments across 10 domains: what each measures, telehealth fit, and which report it feeds.',w:'Clinicians, Driving OT'},
  fca:{t:'FCA Builder',f:'fca.html',k:'Builder',d:'Write a Functional Capacity Assessment one section at a time, with score bands, support costs and checks.',w:'Clinicians'},
  ptd:{t:'Potential to Drive',f:'ptd.html',k:'Builder',d:'Learner driver report: everyday skills, commentary drive, Michon levels and lesson goals.',w:'Driving OTs'},
  ftd:{t:'Fitness to Drive',f:'ftd.html',k:'Builder',d:'Licensed driver report after a medical change: Austroads vision, cognition, on-road findings.',w:'Driving OTs'},
  sensory:{t:'Sensory Profile Report',f:'sensory.html',k:'Builder',d:'Sensory Profile results as a plain-language summary for schools and other stakeholders.',w:'Clinicians'},
  goals:{t:'Goal Plan',f:'goals.html',k:'Builder',d:'SMART goals in the client\'s own words. Fill five parts and the goal sentence writes itself.',w:'Clinicians'},
  summary:{t:'Service Summary',f:'summary.html',k:'Builder',d:'Plan reassessment, progress update or handover: hours used, goal progress, costed recommendations.',w:'Clinicians'},
  letter:{t:'Letter of Support',f:'letter.html',k:'Builder',d:'A clean letter on Estus letterhead. Fill in who and to whom, write it, download.',w:'Clinicians'},

  neuroaffirming:{t:'Neuroaffirming Practice',f:'neuroaffirming.html',k:'Guide',d:'The Estus way: neurotypes, monotropism, double empathy, masking and burnout, and how they show up in every session.',w:'Everyone'},
  nervous:{t:'Nervous System',f:'nervous.html',k:'Guide',d:'Accelerator and brake, the live body lab, window of tolerance, interoception and co-regulation.',w:'Everyone'},
  otmodels:{t:'OT Models and Frames',f:'ot-models.html',k:'Map',d:'MOHO, CMOP-E, PEO and Kawa, six frames of reference, three process frameworks and when to reach for each.',w:'Clinicians'},
  ef:{t:'Executive Function',f:'executive-function.html',k:'Map',d:'Ten EF skills, the models behind them and 34 supports: environment, routine, tool, then skill.',w:'Everyone'},
  problemsolving:{t:'Problem Solving',f:'problem-solving.html',k:'Guide',d:'18 plain-language thinking tools, from bottleneck to Rule of 100 and task analysis.',w:'Everyone'},
  hinges:{t:'Small Hinges Overview',f:'hinges.html',k:'Guide',d:'One focused session per area. The model, Find Your Hinge and the session shape.',w:'Clinicians, Marketing'},
  sleep:{t:'Sleep Architecture',f:'sleep.html',k:'Guide',d:'A wind-down that works for your brain, and a sleep window you can keep.',w:'Clinicians'},
  morning:{t:'Morning Architecture',f:'morning.html',k:'Guide',d:'Up and out the door without burning your energy before the day starts.',w:'Clinicians'},
  energy:{t:'Energy Management',f:'energy.html',k:'Guide',d:'Spend energy on purpose, with rest built in rather than earned.',w:'Clinicians'},
  load:{t:'Cognitive Load Reduction',f:'load.html',k:'Guide',d:'Fewer things to hold in your head, so the important ones get done.',w:'Clinicians'},
  transition:{t:'Transition Scaffolding',f:'transition.html',k:'Guide',d:'Easier switches between tasks, places and parts of the day.',w:'Clinicians'},
  shutdown:{t:'Shutdown Ritual',f:'shutdown.html',k:'Guide',d:'A clear end to the work day, so your brain can clock off.',w:'Clinicians'},
  gaming:{t:'Gaming-Informed Therapy',f:'gaming.html',k:'Guide',d:'Games and our Minecraft server for OT goals. Goal-to-game mapper, safety and teen moderators.',w:'Clinicians'},
  act:{t:'ACT',f:'act.html',k:'Guide',d:'Psychological flexibility for doing what matters. Defusion and values tools, done the neuroaffirming way.',w:'Clinicians'},
  actgame:{t:'Rematch With Fear',f:'act-game.html',k:'Tool',d:'The ACT practice game.',w:'Clinicians',hide:1},
  cbt:{t:'CBT',f:'cbt.html',k:'Guide',d:'The thought, feeling, body, action cycle. Thought record and exposure ladder.',w:'Clinicians'},
  beliefs:{t:'Core Beliefs',f:'beliefs.html',k:'Guide',d:'The deep stories under everyday thoughts, including the ones neurodivergent clients are taught.',w:'Clinicians'},
  mi:{t:'Motivational Interviewing',f:'mi.html',k:'Guide',d:'Spirit, OARS, change talk and the righting reflex. Readiness ruler and practice.',w:'Clinicians, Ops'},
  sportpsych:{t:'Sport Psychology',f:'sport-psych.html',k:'Map',d:'The ten areas of sport and exercise psychology on one map, with a deep dive into each.',w:'Clinicians'},
  chaining:{t:'Chaining Plan',f:'chaining.html',k:'Handout',d:'Forward or backward chaining for one routine, with who does which step this week.',w:'Clinicians'},
  prompts:{t:'Prompt Hierarchy Guide',f:'prompts.html',k:'Handout',d:'The prompt ladder for support workers. General education, never a plan for one person.',w:'Clinicians'},
  planner:{t:'Student Planner',f:'planner.html',k:'Handout',d:'A one-week planner: week grid, assessments planned backwards, study recipe and pack list.',w:'Clinicians'},

  growthhq:{t:'Growth HQ',f:'growth.html',k:'Guide',d:'How Estus grows on one page: the plan, weekly rhythm, scoreboard, CTA map, hook bank and copy check.',w:'Marketing, Leads'},
  footage:{t:'Clip Library',f:'footage.html',k:'Library',d:'Every B-roll and podcast clip in one search. Tap a clip to open it in Drive.',w:'Marketing, Clinicians'},
  shortsmaker:{t:'Shorts Studio',f:'shorts.html',k:'Tool',d:'Prompt builder for a short or an edit, the playbook, B-roll tagging and the tagging standard.',w:'Marketing, Clinicians'},
  mustbenice:{t:'Must Be Nice',f:'must-be-nice.html',k:'Tool',d:'55 ready cards and a post maker for overlays and carousels.',w:'Marketing, Clinicians'},
  metaads:{t:'Meta Ads System',f:'meta.html',k:'Guide',d:'Funnel maths, ad scripts, shoot lists and the weekly review, rebuilt for Estus.',w:'Marketing, Leads'},
  copy:{t:'Geometry Puzzle Copy',f:'copy.html',k:'Tool',d:'Find the one fact that makes yes feel obvious, then say it in plain words.',w:'Marketing, Clinicians'},
  gp:{t:'GP Referral Pathways',f:'gp.html',k:'Guide',d:'Become the easy answer to a form GPs dread. Pathway, scripts, lunch and learn.',w:'Driving OT, Leads'},

  culture:{t:'Estus Culture',f:'culture.html',k:'Guide',d:'What we believe, how we work, our rituals, supervision, who we see and how we lead.',w:'Everyone'},
  playbook:{t:'Training Playbook',f:'playbook.html',k:'Guide',d:'The Estus Session, the correction and lock-in loop, and the method for a neurodivergent team.',w:'Everyone'},
  calendar:{t:'Calendar Management',f:'calendar.html',k:'Tool',d:'Lifestyle first. The three Estus calendars, build order, transition prompts and a weekly planner.',w:'Everyone'},
  gm:{t:'GM Mode',f:'gm.html',k:'Tool',d:'A 60-second reset, values turned into protected blocks, and habits booked as reps.',w:'Everyone'},
  signature:{t:'Email Signature',f:'signature.html',k:'Builder',d:'Your Estus signature for Gmail in two minutes.',w:'Everyone'},
  check:{t:'Clinician Check Card',f:'check.html',k:'Tool',d:'Run the fortnightly 1:1 live. Numbers check against the thresholds; summary ready to send.',w:'Leads, Clinicians'},
  accelerator:{t:'Estus Accelerator',f:'accelerator.html',k:'Guide',d:'The 2 to 3 year program: phases, four leadership pathways and the board of advisors.',w:'Clinicians, Leads'},
  selfmastery:{t:'Self-Mastery Shelf',f:'self-mastery.html',k:'Guide',d:'Six books chapter by chapter, every idea graded against the research and tied to Stoicism.',w:'Everyone'}
};

/* call number, subject headings */
var CAT = {
  culture:['001.1',['Team culture']],
  playbook:['001.2',['Training method','Team culture']],
  calendar:['005.1',['Time and calendars','Habits']],
  gm:['005.2',['Habits','Time and calendars']],
  signature:['005.3',['Admin']],
  check:['007.1',['Supervision','Career development']],
  accelerator:['007.2',['Career development','Training method']],

  nervous:['152',['Nervous system','Emotional regulation','Sensory processing']],
  ef:['153.4',['Executive function','Routines','Habits']],
  problemsolving:['153.43',['Problem solving','Executive function']],
  act:['158.1',['Acceptance and commitment therapy','Anxiety','Emotional regulation']],
  actgame:['158.1',['Acceptance and commitment therapy']],
  cbt:['158.2',['Cognitive behavioural therapy','Anxiety']],
  beliefs:['158.3',['Cognitive behavioural therapy','Neuroaffirming practice']],
  mi:['158.4',['Motivational interviewing','Goal setting']],
  selfmastery:['188',['Stoicism','Habits','Career development']],

  journey:['361',['Client journey','Enquiries and onboarding','Reports']],
  nurture:['362.1',['Enquiries and onboarding','Scripts and templates','Referrals']],
  welcome:['362.2',['Enquiries and onboarding','Scripts and templates','Supervision']],

  neuroaffirming:['610.1',['Neuroaffirming practice','OT theory']],
  otmodels:['610.2',['OT theory']],
  hinges:['615',['Small Hinges','Routines']],
  sleep:['615.1',['Small Hinges','Sleep','Routines']],
  morning:['615.2',['Small Hinges','Routines']],
  energy:['615.3',['Small Hinges','Energy and rest']],
  load:['615.4',['Small Hinges','Executive function']],
  transition:['615.5',['Small Hinges','Transitions','Routines']],
  shutdown:['615.6',['Small Hinges','Routines','Energy and rest']],
  assessments:['616',['Assessment','Driving','Reports']],
  fca:['616.1',['Assessment','Reports','NDIS']],
  sensory:['616.2',['Sensory processing','Assessment','Reports']],
  ptd:['617.1',['Driving','Assessment','Reports']],
  ftd:['617.2',['Driving','Assessment','Reports']],
  goals:['618.1',['Goal setting','NDIS']],
  summary:['618.2',['Reports','NDIS','Goal setting']],
  letter:['618.3',['Reports','NDIS','Scripts and templates']],
  chaining:['619.1',['Routines','Support workers','Families']],
  prompts:['619.2',['Support workers','Families']],
  planner:['619.3',['Study and school','Executive function','Families']],

  growthhq:['658',['Marketing','Video and content']],
  metaads:['658.1',['Advertising','Marketing']],
  copy:['658.2',['Copywriting','Marketing']],
  gp:['658.3',['Referrals','Driving','Marketing']],

  footage:['778.1',['Video and content']],
  shortsmaker:['778.2',['Video and content','Copywriting']],
  mustbenice:['778.3',['Video and content','Copywriting']],
  gaming:['794.8',['Gaming','Goal setting','Families']],
  sportpsych:['796.01',['Sport and performance','Emotional regulation']]
};

/* the controlled vocabulary: every subject heading in use, with a scope note */
var SUBJECTS = {
  'Acceptance and commitment therapy':'ACT tools for doing what matters with hard thoughts on board.',
  'Admin':'Everyday set-up: signatures and the like.',
  'Advertising':'Paid ads, funnel maths and the weekly review.',
  'Anxiety':'Understanding and working with worry and fear.',
  'Assessment':'Choosing, running and scoring assessments.',
  'Career development':'Pathways, 1:1s and growing as a clinician.',
  'Client journey':'A client from referral to the 12 month review.',
  'Cognitive behavioural therapy':'Thoughts, feelings, body and actions, and the beliefs under them.',
  'Copywriting':'Words that sell, hooks and captions.',
  'Driving':'Driving OT: learners, licensed drivers and GP referrers.',
  'Emotional regulation':'Staying in the window of tolerance.',
  'Energy and rest':'Spending energy on purpose, rest built in.',
  'Enquiries and onboarding':'First enquiry to first session.',
  'Executive function':'Planning, starting, switching and holding things in mind.',
  'Families':'For parents, carers and the people around the client.',
  'Gaming':'Games and the Estus server as therapy.',
  'Goal setting':'Goals in the client\'s own words.',
  'Habits':'Habits, routines for the clinician, values into action.',
  'Marketing':'How Estus grows.',
  'Motivational interviewing':'Change talk, OARS and readiness.',
  'NDIS':'Reports and plans written for the NDIS.',
  'Neuroaffirming practice':'The Estus way: neurotypes, masking, burnout, double empathy.',
  'Nervous system':'Accelerator and brake, interoception and co-regulation.',
  'OT theory':'Models, frames of reference and process frameworks.',
  'Problem solving':'Plain-language thinking tools.',
  'Referrals':'Getting and following up referrals.',
  'Reports':'Writing reports, summaries and letters.',
  'Routines':'Daily routines and how to build them.',
  'Scripts and templates':'Words to say or send, ready to copy.',
  'Sensory processing':'Sensory profiles, sensory needs and interoception.',
  'Sleep':'Wind-down and the sleep window.',
  'Small Hinges':'The six one-session programs.',
  'Sport and performance':'Sport psychology and performing under pressure.',
  'Stoicism':'Stoic ideas in plain modern words.',
  'Study and school':'Study, assessments and school life.',
  'Supervision':'1:1s, peer review and performance numbers.',
  'Support workers':'Training and handouts for support teams.',
  'Team culture':'What we believe and how we work.',
  'Time and calendars':'Calendars, planning the week, protecting time.',
  'Training method':'How Estus trains and learns.',
  'Transitions':'Switching between tasks, places and parts of the day.',
  'Video and content':'Footage, shorts and posts.'
};

/* the Estus Classification. Dewey-flavoured on purpose: 150 psychology, 188 Stoics, 658 marketing, 794.8 video games, 796 sport. */
var CLASSES = [
  {n:'000',r:'000-099',t:'Estus',d:'Who we are, how we train and how you run your week.',ch:[
    {n:'001',t:'Who we are',d:'Culture and the training method',p:['culture','playbook']},
    {n:'005',t:'Your week',d:'Calendars, GM Mode and your signature',p:['calendar','gm','signature']},
    {n:'007',t:'Your growth',d:'Your 1:1 and your pathway',p:['check','accelerator']}]},
  {n:'100',r:'100-199',t:'Mind',d:'Psychology and thinking: how brains work and the talking therapies.',ch:[
    {n:'152',t:'Nervous system',d:'Regulation, the body lab and co-regulation',p:['nervous']},
    {n:'153',t:'Thinking',d:'Executive function and problem solving',p:['ef','problemsolving']},
    {n:'158',t:'Therapy approaches',d:'ACT, CBT, core beliefs and MI',p:['act','cbt','beliefs','mi']},
    {n:'188',t:'Stoic philosophy',d:'Self-mastery, chapter by chapter',p:['selfmastery']}]},
  {n:'300',r:'300-399',t:'Clients',d:'A client\'s path from first enquiry to the 12 month review.',ch:[
    {n:'361',t:'Client journey',d:'Referral to the 12 month review',p:['journey']},
    {n:'362',t:'Enquiry to first session',d:'Form first, then the free 15 minute call',p:['nurture','welcome']}]},
  {n:'600',r:'600-649',t:'Practice',d:'OT foundations, programs, assessment, reports and handouts.',ch:[
    {n:'610',t:'Foundations',d:'The Estus way and OT theory',p:['neuroaffirming','otmodels']},
    {n:'615',t:'Small Hinges',d:'Six one-session programs',p:['hinges','sleep','morning','energy','load','transition','shutdown']},
    {n:'616',t:'Assessment',d:'Pick the tool, then write the report',p:['assessments','fca','sensory']},
    {n:'617',t:'Driving',d:'Learner and licensed driver reports',p:['ptd','ftd']},
    {n:'618',t:'Goals and reports',d:'Goals, summaries and letters',p:['goals','summary','letter']},
    {n:'619',t:'Client handouts',d:'For clients, families and support teams',p:['chaining','prompts','planner']}]},
  {n:'650',r:'650-699',t:'Growth',d:'How Estus grows: the plan, ads, copy and referrers.',ch:[
    {n:'658',t:'Marketing',d:'The plan, ads, copy and GP referrers',p:['growthhq','metaads','copy','gp']}]},
  {n:'700',r:'700-799',t:'Media and play',d:'Footage, shorts, games and sport.',ch:[
    {n:'778',t:'Video and footage',d:'Clips, shorts and posts',p:['footage','shortsmaker','mustbenice']},
    {n:'794',t:'Games',d:'Gaming-informed therapy',p:['gaming']},
    {n:'796',t:'Sport',d:'Sport and exercise psychology',p:['sportpsych']}]}
];

/* reading lists. "starter" keeps the old Start path ticks. */
var LISTS = [
  {id:'starter',t:'New starter',d:'Your first two weeks at Estus, in order.',for:'Everyone new',steps:[
    {t:'Estus Culture',p:['culture']},
    {t:'Training Playbook',p:['playbook']},
    {t:'Neuroaffirming Practice',p:['neuroaffirming']},
    {t:'Client Journey Checklist',p:['journey']},
    {t:'Enquiry to first session',p:['nurture','welcome']},
    {t:'Small Hinges',p:['hinges','sleep','morning','energy','load','transition','shutdown']},
    {t:'Clinician Check Card',p:['check']}]},
  {id:'approaches',t:'Therapy approaches',d:'How we think about brains, then the talking tools we use.',for:'Clinicians',steps:[
    {t:'Neuroaffirming Practice',p:['neuroaffirming']},{t:'Nervous System',p:['nervous']},{t:'ACT',p:['act']},
    {t:'CBT and core beliefs',p:['cbt','beliefs']},{t:'Motivational Interviewing',p:['mi']}]},
  {id:'reports',t:'Assessments and reports',d:'From picking the right tool to the letter at the end.',for:'Clinicians',steps:[
    {t:'Assessment Atlas',p:['assessments']},{t:'FCA Builder',p:['fca']},{t:'Sensory Profile Report',p:['sensory']},
    {t:'Goal Plan',p:['goals']},{t:'Service Summary',p:['summary']},{t:'Letter of Support',p:['letter']}]},
  {id:'driving',t:'Driving OT',d:'Everything for a driving assessment and the GPs who refer.',for:'Driving OTs',steps:[
    {t:'Assessment Atlas',p:['assessments']},{t:'Potential to Drive',p:['ptd']},{t:'Fitness to Drive',p:['ftd']},
    {t:'GP Referral Pathways',p:['gp']},{t:'Letter of Support',p:['letter']}]},
  {id:'content',t:'Content and marketing',d:'The plan, then the clips, shorts and words.',for:'Marketing, Clinicians',steps:[
    {t:'Growth HQ',p:['growthhq']},{t:'Clip Library',p:['footage']},{t:'Shorts Studio',p:['shortsmaker']},
    {t:'Must Be Nice',p:['mustbenice']},{t:'Geometry Puzzle Copy',p:['copy']}]},
  {id:'leading',t:'Leading at Estus',d:'For seniors and anyone on a leadership pathway.',for:'Leads',steps:[
    {t:'Estus Culture',p:['culture']},{t:'Training Playbook',p:['playbook']},{t:'Clinician Check Card',p:['check']},
    {t:'Estus Accelerator',p:['accelerator']},{t:'Self-Mastery Shelf',p:['selfmastery']}]}
];

var ACC = {
  journey:'2026-10-30',nurture:'2026-10-30',welcome:'2026-10-30',assessments:'2026-11-11',fca:'2026-11-01',ptd:'2026-11-01',ftd:'2026-11-01',
  sensory:'2026-11-10',goals:'2026-11-10',summary:'2026-11-10',letter:'2026-11-13',neuroaffirming:'2026-11-11',nervous:'2026-10-30',otmodels:'2026-11-11',
  ef:'2026-11-11',problemsolving:'2026-11-10',hinges:'2026-10-30',sleep:'2026-10-30',morning:'2026-10-30',energy:'2026-10-30',load:'2026-10-30',
  transition:'2026-10-30',shutdown:'2026-10-30',gaming:'2026-10-30',act:'2026-10-30',actgame:'2026-10-31',cbt:'2026-10-30',beliefs:'2026-11-11',
  mi:'2026-10-30',sportpsych:'2026-11-11',chaining:'2026-11-10',prompts:'2026-11-10',planner:'2026-11-10',growthhq:'2026-11-14',footage:'2026-11-25',
  shortsmaker:'2026-11-14',mustbenice:'2026-11-10',metaads:'2026-11-11',copy:'2026-11-04',gp:'2026-10-30',culture:'2026-10-30',playbook:'2026-10-30',
  calendar:'2026-10-30',gm:'2026-11-13',signature:'2026-11-04',check:'2026-10-30',accelerator:'2026-10-30',selfmastery:'2026-11-20'
};

var TOOLS = ['fca','ptd','summary','nurture','journey','check','shortsmaker','footage'];

var REV = [
  {d:'2026-12-15',t:'The hub is now a library catalogue. Search, browse by subject, class, format or audience, and follow reading lists instead of one path.'},
  {d:'2026-12-14',t:'Clip Library: privacy approved on seven older clips.'},
  {d:'2026-12-12',t:'Clip Library: new B-roll of walking down stairs and Zelda on the desk monitor.'},
  {d:'2026-12-01',t:'What to Send replaces the old nurture trainer: one job and one call to action per message.'}
];

/* ---------- derived: call numbers, cutters, homes, shelf order ---------- */
function cutter(t) { var w = t.replace(/^(The|An|A|Estus)\s+/i, '').replace(/[^A-Za-z ]/g, '').split(' ')[0]; return w.slice(0, 3).toUpperCase(); }
var CODE = {}, HOME = {}, ORDER = [], CUT = {}, SU = {}, AU = {};
Object.keys(P).forEach(function (s) {
  var c = CAT[s] || ['000', []];
  CODE[s] = c[0]; SU[s] = c[1]; CUT[s] = cutter(P[s].t);
  AU[s] = P[s].w.split(/,\s*/).map(function (a) { return a === 'Driving OTs' ? 'Driving OT' : a; });
  P[s].slug = s; P[s].cn = c[0]; P[s].cu = CUT[s]; P[s].su = c[1]; P[s].au = AU[s]; P[s].acc = ACC[s] || '';
});
CLASSES.forEach(function (k) {
  k.ch.forEach(function (c) {
    c.p.forEach(function (slug, i) { HOME[slug] = { s: k, c: c, i: i }; ORDER.push(slug); });
  });
});
P.actgame && (HOME.actgame = HOME.act);
var BYFILE = {};
Object.keys(P).forEach(function (s) { BYFILE[P[s].f] = s; });
var STARTER = LISTS[0].steps;

window.MANUAL = { P: P, CAT: CAT, SUBJECTS: SUBJECTS, CLASSES: CLASSES, SECTIONS: CLASSES, LISTS: LISTS, START: STARTER, TOOLS: TOOLS, REV: REV,
  CODE: CODE, CUT: CUT, SU: SU, AU: AU, HOME: HOME, ORDER: ORDER, BYFILE: BYFILE,
  FORMATS: ['Guide','Tool','Builder','Map','Handout','Library'] };
})();
