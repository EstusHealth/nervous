/* Estus Training Manual: the one list of every page.
   Change a title, a chapter or the Start path here and the top bar, search, contents,
   Today page, chapter tabs and footers all follow.
   P[slug]:   t title, f file, d one line, k kind (Guide, Tool, Builder, Library, Map, Handout), w who it is for
   SECTIONS:  n number, id, t title, d one line, ch chapters: n number, t title, d one line, p page slugs (in order)
              A page's code is its chapter number plus its place: 20.3.2 is the second page in chapter 20.3.
   START:     the first-two-weeks path. Each step is one page or several (done when all are done).
   TOOLS:     the default Daily tools on Today. Anyone can pin their own from any page.
   REV:       what changed lately, newest first. Plain words, no em-dashes. */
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

var SECTIONS = [
  {n:'10',id:'clients',t:'Clients',d:'Everything for a client, in the order it happens.',ch:[
    {n:'10.1',t:'The client journey',d:'Referral to the 12-month review',p:['journey']},
    {n:'10.2',t:'Lead to first session',d:'Form first, then the free 15 minute call',p:['nurture','welcome']},
    {n:'10.3',t:'Assess',d:'Pick the tool, then write the report',p:['assessments','fca','ptd','ftd','sensory']},
    {n:'10.4',t:'Plan goals',d:'Goals in the client\'s own words',p:['goals']},
    {n:'10.5',t:'Report and review',d:'Progress, reassessment, handover and letters',p:['summary','letter']}]},
  {n:'20',id:'therapy',t:'Therapy',d:'How we do therapy: foundations, programs, approaches and handouts.',ch:[
    {n:'20.1',t:'Foundations',d:'The Estus way every clinician needs',p:['neuroaffirming','nervous','otmodels']},
    {n:'20.2',t:'Executive function',d:'Skills, supports and thinking tools',p:['ef','problemsolving']},
    {n:'20.3',t:'Small Hinges',d:'Six one-session programs',p:['hinges','sleep','morning','energy','load','transition','shutdown']},
    {n:'20.4',t:'Approaches',d:'The therapies we use in sessions',p:['act','cbt','beliefs','mi','gaming','sportpsych']},
    {n:'20.5',t:'Client handouts',d:'For clients, families and support teams',p:['chaining','prompts','planner']}]},
  {n:'30',id:'growth',t:'Growth',d:'How Estus grows: content, ads and referrers.',ch:[
    {n:'30.1',t:'Growth HQ',d:'The plan on one page',p:['growthhq']},
    {n:'30.2',t:'Content studio',d:'Clips, shorts and posts',p:['footage','shortsmaker','mustbenice']},
    {n:'30.3',t:'Ads and copy',d:'Paid and the words that sell',p:['metaads','copy']},
    {n:'30.4',t:'Referrers',d:'GPs and other referrers',p:['gp']}]},
  {n:'40',id:'me',t:'Me at Estus',d:'Who we are, how you run your week, how you grow.',ch:[
    {n:'40.1',t:'Who we are',d:'Culture and the training method',p:['culture','playbook']},
    {n:'40.2',t:'Your week',d:'Calendars, GM Mode and your signature',p:['calendar','gm','signature']},
    {n:'40.3',t:'Your growth',d:'Your 1:1, your pathway, your reading',p:['check','accelerator','selfmastery']}]}
];

var START = [
  {t:'Estus Culture',p:['culture']},
  {t:'Training Playbook',p:['playbook']},
  {t:'Neuroaffirming Practice',p:['neuroaffirming']},
  {t:'Client Journey Checklist',p:['journey']},
  {t:'Lead to first session',p:['nurture','welcome']},
  {t:'Small Hinges',p:['hinges','sleep','morning','energy','load','transition','shutdown']},
  {t:'Clinician Check Card',p:['check']}
];

var TOOLS = ['fca','ptd','summary','nurture','journey','check','shortsmaker','footage'];

var REV = [
  {d:'2026-12-12',t:'The hub is now the Estus Training Manual: one numbered contents, a Today page with your path and tools, and find anything with / or Ctrl+K.'},
  {d:'2026-12-12',t:'Clip Library: new B-roll of walking down stairs and Zelda on the desk monitor.'},
  {d:'2026-12-10',t:'Clip Library and Tag B-roll can sort Newest first.'},
  {d:'2026-12-01',t:'What to Send replaces the old nurture trainer: one job and one call to action per message.'}
];

/* codes, homes and the flat reading order */
var CODE = {}, HOME = {}, ORDER = [];
SECTIONS.forEach(function (s) {
  s.ch.forEach(function (c) {
    c.p.forEach(function (slug, i) {
      CODE[slug] = c.p.length > 1 ? c.n + '.' + (i + 1) : c.n;
      HOME[slug] = { s: s, c: c, i: i };
      ORDER.push(slug);
    });
  });
});
P.actgame && (CODE.actgame = CODE.act, HOME.actgame = HOME.act);
var BYFILE = {};
Object.keys(P).forEach(function (s) { P[s].slug = s; BYFILE[P[s].f] = s; });

window.MANUAL = { P: P, SECTIONS: SECTIONS, START: START, TOOLS: TOOLS, REV: REV, CODE: CODE, HOME: HOME, ORDER: ORDER, BYFILE: BYFILE };
})();
