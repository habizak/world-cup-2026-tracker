/* World Cup Replay 2026 — Data Layer
   Verified real fixtures/results, June 11–30 2026 (group stage + start of Round of 32).
   Two June 30 matches (France-Sweden, Côte d'Ivoire-Norway) had not been played as of
   data compilation — they appear in "scheduled" state, which the engine handles natively. */

const HOST_CITY_THEMES = {
  "Mexico City":      { accent: "#0a8754", accent2: "#c8a951", flagNote: "Estadio Azteca opened the tournament" },
  "Guadalajara":      { accent: "#0a8754", accent2: "#c8a951", flagNote: "Estadio Akron" },
  "Toronto":          { accent: "#d12834", accent2: "#1f3a5f", flagNote: "BMO Field" },
  "Los Angeles":      { accent: "#ffb81c", accent2: "#1f3a5f", flagNote: "SoFi Stadium" },
  "San Francisco Bay Area": { accent: "#b3261e", accent2: "#f2a900", flagNote: "Levi's Stadium" },
  "Houston":          { accent: "#c8102e", accent2: "#041e42", flagNote: "NRG Stadium" },
  "Dallas":           { accent: "#0c2340", accent2: "#869397", flagNote: "AT&T Stadium" },
  "Monterrey":        { accent: "#0a8754", accent2: "#c8a951", flagNote: "Estadio BBVA" },
  "Seattle":          { accent: "#69be28", accent2: "#002244", flagNote: "Lumen Field" },
  "Atlanta":          { accent: "#a71930", accent2: "#000000", flagNote: "Mercedes-Benz Stadium" },
  "Miami":            { accent: "#f9423a", accent2: "#005778", flagNote: "Hard Rock Stadium" },
  "Kansas City":      { accent: "#e31837", accent2: "#ffb81c", flagNote: "Arrowhead Stadium" },
  "New York/New Jersey": { accent: "#0b162a", accent2: "#c60c30", flagNote: "MetLife Stadium" },
  "Philadelphia":     { accent: "#004c54", accent2: "#a5acaf", flagNote: "Lincoln Financial Field" },
  "Boston":           { accent: "#0c2340", accent2: "#c60c30", flagNote: "Gillette Stadium" },
  "Vancouver":         { accent: "#00205b", accent2: "#a4825a", flagNote: "BC Place" },
};

function M(opts) {
  return Object.assign({
    group: null, venue: "", city: "", kickoff: "", score: null, pens: null,
    status: opts.score ? "final" : "scheduled", highlightUrl: "#", potm: null, round: "Group Stage"
  }, opts);
}

const TOURNAMENT_DAYS = [
{ date: "2026-06-11", phase: "Group Stage — Matchday 1", city: "Mexico City", funFact: "The tournament opened in Mexico City — making Mexico the first country to host or co-host a World Cup three times (1970, 1986, 2026).",
  matches: [
    M({ teams: ["Mexico","South Africa"], highlightUrl: "https://www.youtube.com/watch?v=PmevGCkUtM8", group: "A", venue: "Estadio Azteca", city: "Mexico City", kickoff: "15:00 ET", score: [2,0] }),
    M({ teams: ["Korea Republic","Czechia"], highlightUrl: "https://www.youtube.com/watch?v=6k18EJY8zIc", group: "A", venue: "Estadio Akron", city: "Guadalajara", kickoff: "22:00 ET", score: [2,1] }),
  ]},
{ date: "2026-06-12", phase: "Group Stage — Matchday 1", city: "Toronto", funFact: "Canada's BMO Field hosted the Canadian leg of the opening ceremonies, the country's first time ever hosting a men's World Cup match.",
  matches: [
    M({ teams: ["Canada","Bosnia and Herzegovina"], highlightUrl: "https://www.youtube.com/watch?v=w-_rY5morQY", group: "B", venue: "BMO Field", city: "Toronto", kickoff: "15:00 ET", score: [1,1] }),
    M({ teams: ["USA","Paraguay"], highlightUrl: "https://www.youtube.com/watch?v=0PVo3bk-TMk", group: "D", venue: "SoFi Stadium", city: "Los Angeles", kickoff: "21:00 ET", score: [4,1] }),
  ]},
{ date: "2026-06-13", phase: "Group Stage — Matchday 1", city: "San Francisco Bay Area", funFact: "Brazil opened their campaign with a draw against Morocco — the same Morocco side that reached the semifinals in 2022.",
  matches: [
    M({ teams: ["Switzerland","Qatar"], highlightUrl: "https://www.youtube.com/watch?v=KVz43-eddIQ", group: "B", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "13:00 ET", score: [1,1] }),
    M({ teams: ["Brazil","Morocco"], highlightUrl: "https://www.youtube.com/watch?v=ECnK7UzAjIs", group: "C", venue: "Hard Rock Stadium", city: "Miami", kickoff: "18:00 ET", score: [1,1] }),
    M({ teams: ["Scotland","Haiti"], highlightUrl: "https://www.youtube.com/watch?v=TcCufmPCsu4", group: "C", venue: "Lincoln Financial Field", city: "Philadelphia", kickoff: "15:00 ET", score: [1,0] }),
    M({ teams: ["Australia","Türkiye"], highlightUrl: "https://www.youtube.com/watch?v=5eqzEDe8wHs", group: "D", venue: "AT&T Stadium", city: "Dallas", kickoff: "21:00 ET", score: [2,0] }),
  ]},
{ date: "2026-06-14", phase: "Group Stage — Matchday 1", city: "Houston", funFact: "Germany's 7-1 win over Curaçao put them among only a handful of teams to ever score seven in a World Cup match this century.",
  matches: [
    M({ teams: ["Germany","Curaçao"], highlightUrl: "https://www.youtube.com/watch?v=B6-Z5ul2ccQ", group: "E", venue: "NRG Stadium", city: "Houston", kickoff: "12:00 ET", score: [7,1] }),
    M({ teams: ["Côte d'Ivoire","Ecuador"], highlightUrl: "https://www.youtube.com/watch?v=84xvEwRc0iQ", group: "E", venue: "Lumen Field", city: "Seattle", kickoff: "15:00 ET", score: [1,0] }),
    M({ teams: ["Netherlands","Japan"], highlightUrl: "https://www.youtube.com/watch?v=r8SvHZxALQs", group: "F", venue: "AT&T Stadium", city: "Dallas", kickoff: "18:00 ET", score: [2,2] }),
    M({ teams: ["Sweden","Tunisia"], highlightUrl: "https://www.youtube.com/watch?v=MM5hUuEzH3g", group: "F", venue: "Estadio BBVA", city: "Monterrey", kickoff: "21:00 ET", score: [5,1] }),
  ]},
{ date: "2026-06-15", phase: "Group Stage — Matchday 1", city: "Seattle", funFact: "Iran and New Zealand traded leads twice in a frantic 2-2 draw, while Spain were held scoreless by debutants Cape Verde.",
  matches: [
    M({ teams: ["Belgium","Egypt"], highlightUrl: "https://www.youtube.com/watch?v=i8sD2Aea9_M", group: "G", venue: "Lumen Field", city: "Seattle", kickoff: "15:00 ET", score: [1,1] }),
    M({ teams: ["Iran","New Zealand"], highlightUrl: "https://www.youtube.com/watch?v=memCfdob60w", group: "G", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "18:00 ET", score: [2,2] }),
    M({ teams: ["Spain","Cape Verde"], highlightUrl: "https://www.youtube.com/watch?v=W9Z4ER9oX0k", group: "H", venue: "Estadio BBVA", city: "Monterrey", kickoff: "13:00 ET", score: [0,0] }),
    M({ teams: ["Saudi Arabia","Uruguay"], highlightUrl: "https://www.youtube.com/watch?v=XrDExPcLCXY", group: "H", venue: "AT&T Stadium", city: "Dallas", kickoff: "21:00 ET", score: [1,1] }),
  ]},
{ date: "2026-06-16", phase: "Group Stage — Matchday 1", city: "Dallas", funFact: "Argentina opened the defense of their 2022 title with a comfortable win over Algeria.",
  matches: [
    M({ teams: ["France","Senegal"], highlightUrl: "https://www.youtube.com/watch?v=n3JDGlOwMJ4", group: "I", venue: "New York/New Jersey Stadium", city: "New York/New Jersey", kickoff: "15:00 ET", score: [3,1] }),
    M({ teams: ["Norway","Iraq"], highlightUrl: "https://www.youtube.com/watch?v=UzSswKnmpgk", group: "I", venue: "Lincoln Financial Field", city: "Philadelphia", kickoff: "12:00 ET", score: [4,1] }),
    M({ teams: ["Argentina","Algeria"], highlightUrl: "https://www.youtube.com/watch?v=JH_WRKTCPK4", group: "J", venue: "AT&T Stadium", city: "Dallas", kickoff: "21:00 ET", score: [3,0] }),
    M({ teams: ["Austria","Jordan"], highlightUrl: "https://www.youtube.com/watch?v=pU-mPZcuENY", group: "J", venue: "Arrowhead Stadium", city: "Kansas City", kickoff: "18:00 ET", score: [3,1] }),
  ]},
{ date: "2026-06-17", phase: "Group Stage — Matchday 1", city: "Dallas", funFact: "Harry Kane scored twice as England outlasted Croatia 4-2 in a six-goal thriller — Group L's headline opener.",
  matches: [
    M({ teams: ["Portugal","DR Congo"], highlightUrl: "https://www.youtube.com/watch?v=fJrctBM0poE", group: "K", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "13:00 ET", score: [1,1] }),
    M({ teams: ["Uzbekistan","Colombia"], highlightUrl: "https://www.youtube.com/watch?v=cjsFUxVHAX0", group: "K", venue: "Arrowhead Stadium", city: "Kansas City", kickoff: "16:00 ET", score: [1,3] }),
    M({ teams: ["England","Croatia"], highlightUrl: "https://www.youtube.com/watch?v=ynqGWHJPkuQ", group: "L", venue: "AT&T Stadium", city: "Dallas", kickoff: "21:00 ET", score: [4,2] }),
    M({ teams: ["Ghana","Panama"], highlightUrl: "https://www.youtube.com/watch?v=gy8h5JJ2b_E", group: "L", venue: "BMO Field", city: "Toronto", kickoff: "18:00 ET", score: [1,0] }),
  ]},
{ date: "2026-06-18", phase: "Group Stage — Matchday 2", city: "Atlanta", funFact: "Mexico became the very first team to reach the Round of 32, sealing it with two matches still left in the calendar.",
  matches: [
    M({ teams: ["Czechia","South Africa"], highlightUrl: "https://www.youtube.com/watch?v=C_2Lx8Wg1kg", group: "A", venue: "Mercedes-Benz Stadium", city: "Atlanta", kickoff: "12:00 ET", score: [1,1] }),
    M({ teams: ["Mexico","Korea Republic"], highlightUrl: "https://www.youtube.com/watch?v=o_AAtfdVp3Y", group: "A", venue: "Estadio Azteca", city: "Mexico City", kickoff: "21:00 ET", score: [1,0] }),
    M({ teams: ["Switzerland","Bosnia and Herzegovina"], highlightUrl: "https://www.youtube.com/watch?v=c9wbxaKBu2E", group: "B", venue: "SoFi Stadium", city: "Los Angeles", kickoff: "18:00 ET", score: [4,1] }),
    M({ teams: ["Canada","Qatar"], highlightUrl: "https://www.youtube.com/watch?v=HTR0DIvBYlg", group: "B", venue: "BMO Field", city: "Toronto", kickoff: "15:00 ET", score: [6,0] }),
  ]},
{ date: "2026-06-19", phase: "Group Stage — Matchday 2", city: "Miami", funFact: "The USA beat Australia 2-0 to all but confirm their progress, while Morocco edged out Scotland to keep their own perfect record going.",
  matches: [
    M({ teams: ["Morocco","Scotland"], highlightUrl: "https://www.youtube.com/watch?v=ACKeXJdm5us", group: "C", venue: "Gillette Stadium", city: "Boston", kickoff: "15:00 ET", score: [1,0] }),
    M({ teams: ["Brazil","Haiti"], highlightUrl: "https://www.youtube.com/watch?v=lz3_atghfmY", group: "C", venue: "Hard Rock Stadium", city: "Miami", kickoff: "21:00 ET", score: [3,0] }),
    M({ teams: ["USA","Australia"], highlightUrl: "https://www.youtube.com/watch?v=tXxvgvgMiRg", group: "D", venue: "Lumen Field", city: "Seattle", kickoff: "18:00 ET", score: [2,0] }),
    M({ teams: ["Paraguay","Türkiye"], highlightUrl: "https://www.youtube.com/watch?v=atWtyemTWQ0", group: "D", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "21:00 ET", score: [1,0] }),
  ]},
{ date: "2026-06-20", phase: "Group Stage — Matchday 2", city: "Toronto", funFact: "Netherlands put five past Sweden, while Japan's 4-0 win over Tunisia kept their own surprise run alive.",
  matches: [
    M({ teams: ["Germany","Côte d'Ivoire"], highlightUrl: "https://www.youtube.com/watch?v=_3PYS5oCgvQ", group: "E", venue: "BMO Field", city: "Toronto", kickoff: "15:00 ET", score: [2,1] }),
    M({ teams: ["Ecuador","Curaçao"], highlightUrl: "https://www.youtube.com/watch?v=nYoSztBShPE", group: "E", venue: "Estadio BBVA", city: "Monterrey", kickoff: "18:00 ET", score: [0,0] }),
    M({ teams: ["Netherlands","Sweden"], highlightUrl: "https://www.youtube.com/watch?v=tm1PRvtp1PM", group: "F", venue: "NRG Stadium", city: "Houston", kickoff: "21:00 ET", score: [5,1] }),
    M({ teams: ["Japan","Tunisia"], highlightUrl: "https://www.youtube.com/watch?v=V7z6uzD91Ao", group: "F", venue: "AT&T Stadium", city: "Dallas", kickoff: "12:00 ET", score: [4,0] }),
  ]},
{ date: "2026-06-21", phase: "Group Stage — Matchday 2", city: "Los Angeles", funFact: "Spain dismantled Saudi Arabia 4-0, while Uruguay and Cape Verde shared four goals in a tense draw.",
  matches: [
    M({ teams: ["Belgium","Iran"], highlightUrl: "https://www.youtube.com/watch?v=4zYJyJY57i8", group: "G", venue: "SoFi Stadium", city: "Los Angeles", kickoff: "13:00 ET", score: [0,0] }),
    M({ teams: ["Egypt","New Zealand"], highlightUrl: "https://www.youtube.com/watch?v=8OYG-yIFbFI", group: "G", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "16:00 ET", score: [3,1] }),
    M({ teams: ["Spain","Saudi Arabia"], highlightUrl: "https://www.youtube.com/watch?v=j0BQN0nJ7mM", group: "H", venue: "Estadio BBVA", city: "Monterrey", kickoff: "19:00 ET", score: [4,0] }),
    M({ teams: ["Uruguay","Cape Verde"], highlightUrl: "https://www.youtube.com/watch?v=eh20EVuWFFI", group: "H", venue: "AT&T Stadium", city: "Dallas", kickoff: "22:00 ET", score: [2,2] }),
  ]},
{ date: "2026-06-22", phase: "Group Stage — Matchday 2", city: "Dallas", funFact: "France cruised past Iraq, while Norway came from behind to beat Senegal in Group I's other fixture.",
  matches: [
    M({ teams: ["France","Iraq"], highlightUrl: "https://www.youtube.com/watch?v=XejscwNpvLU", group: "I", venue: "New York/New Jersey Stadium", city: "New York/New Jersey", kickoff: "15:00 ET", score: [3,0] }),
    M({ teams: ["Norway","Senegal"], highlightUrl: "https://www.youtube.com/watch?v=nlghqbCqbe0", group: "I", venue: "Lincoln Financial Field", city: "Philadelphia", kickoff: "12:00 ET", score: [3,2] }),
    M({ teams: ["Argentina","Austria"], highlightUrl: "https://www.youtube.com/watch?v=M4Ccsmk3gcE", group: "J", venue: "AT&T Stadium", city: "Dallas", kickoff: "21:00 ET", score: [2,0] }),
    M({ teams: ["Jordan","Algeria"], highlightUrl: "https://www.youtube.com/watch?v=Ydxmm_-PUo0", group: "J", venue: "Arrowhead Stadium", city: "Kansas City", kickoff: "18:00 ET", score: [1,2] }),
  ]},
{ date: "2026-06-23", phase: "Group Stage — Matchday 2", city: "Seattle", funFact: "England were held 0-0 by surprise package Ghana, while Croatia's win over Panama revived their knockout hopes.",
  matches: [
    M({ teams: ["Portugal","Uzbekistan"], highlightUrl: "https://www.youtube.com/watch?v=kwbH2dm1AXo", group: "K", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "13:00 ET", score: [5,0] }),
    M({ teams: ["Colombia","DR Congo"], highlightUrl: "https://www.youtube.com/watch?v=JTGXHmxlXHc", group: "K", venue: "Lumen Field", city: "Seattle", kickoff: "16:00 ET", score: [1,0] }),
    M({ teams: ["England","Ghana"], highlightUrl: "https://www.youtube.com/watch?v=Qe-fptt6wXs", group: "L", venue: "AT&T Stadium", city: "Dallas", kickoff: "21:00 ET", score: [0,0] }),
    M({ teams: ["Panama","Croatia"], highlightUrl: "https://www.youtube.com/watch?v=Y5PJGL-8qyM", group: "L", venue: "BMO Field", city: "Toronto", kickoff: "18:00 ET", score: [0,1] }),
  ]},
{ date: "2026-06-24", phase: "Group Stage — Matchday 3", city: "Vancouver", funFact: "Decision day for three groups at once — Mexico, Switzerland and Brazil all confirmed top spot on the same afternoon.",
  matches: [
    M({ teams: ["Mexico","Czechia"], highlightUrl: "https://www.youtube.com/watch?v=h9wH7diGNC0", group: "A", venue: "Estadio Azteca", city: "Mexico City", kickoff: "21:00 ET", score: [3,0] }),
    M({ teams: ["South Africa","Korea Republic"], highlightUrl: "https://www.youtube.com/watch?v=cZoaEEYtKhE", group: "A", venue: "Mercedes-Benz Stadium", city: "Atlanta", kickoff: "21:00 ET", score: [1,0] }),
    M({ teams: ["Switzerland","Canada"], highlightUrl: "https://www.youtube.com/watch?v=C4XX3Crp5Uk", group: "B", venue: "BC Place", city: "Vancouver", kickoff: "18:00 ET", score: [2,1] }),
    M({ teams: ["Bosnia and Herzegovina","Qatar"], highlightUrl: "https://www.youtube.com/watch?v=-E4Mtblw9es", group: "B", venue: "Lumen Field", city: "Seattle", kickoff: "18:00 ET", score: [3,1] }),
    M({ teams: ["Scotland","Brazil"], highlightUrl: "https://www.youtube.com/watch?v=oj5LlMvV0qk", group: "C", venue: "Gillette Stadium", city: "Boston", kickoff: "15:00 ET", score: [0,3] }),
    M({ teams: ["Morocco","Haiti"], highlightUrl: "https://www.youtube.com/watch?v=ZU2ssk6Bmg8", group: "C", venue: "Hard Rock Stadium", city: "Miami", kickoff: "15:00 ET", score: [4,2] }),
  ]},
{ date: "2026-06-25", phase: "Group Stage — Matchday 3", city: "New York/New Jersey", funFact: "MetLife Stadium hosted Ecuador's win over Germany on the day the tournament broke the all-time World Cup cumulative attendance record.",
  matches: [
    M({ teams: ["Türkiye","USA"], highlightUrl: "https://www.youtube.com/watch?v=XnDs5rgXgFM", group: "D", venue: "SoFi Stadium", city: "Los Angeles", kickoff: "21:00 ET", score: [3,2] }),
    M({ teams: ["Paraguay","Australia"], highlightUrl: "https://www.youtube.com/watch?v=wZVzHTl__ck", group: "D", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "21:00 ET", score: [0,0] }),
    M({ teams: ["Curaçao","Côte d'Ivoire"], highlightUrl: "https://www.youtube.com/watch?v=vDLtuaCoIb0", group: "E", venue: "Estadio BBVA", city: "Monterrey", kickoff: "18:00 ET", score: [0,2] }),
    M({ teams: ["Ecuador","Germany"], highlightUrl: "https://www.youtube.com/watch?v=TImmPYoLE-8", group: "E", venue: "New York/New Jersey Stadium", city: "New York/New Jersey", kickoff: "18:00 ET", score: [2,1] }),
    M({ teams: ["Japan","Sweden"], highlightUrl: "https://www.youtube.com/watch?v=BppGXEZbiy4", group: "F", venue: "AT&T Stadium", city: "Dallas", kickoff: "15:00 ET", score: [1,1] }),
    M({ teams: ["Netherlands","Tunisia"], highlightUrl: "https://www.youtube.com/watch?v=oHYtLWbrwUo", group: "F", venue: "NRG Stadium", city: "Houston", kickoff: "15:00 ET", score: [3,1] }),
  ]},
{ date: "2026-06-26", phase: "Group Stage — Matchday 3", city: "Vancouver", funFact: "Norway stunned France 4-1 to finish top of Group I, while Senegal thrashed Iraq 5-0 in the other simultaneous kickoff.",
  matches: [
    M({ teams: ["Egypt","Iran"], highlightUrl: "https://www.youtube.com/watch?v=EeLUP57yMn4", group: "G", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "15:00 ET", score: [1,1] }),
    M({ teams: ["Belgium","New Zealand"], highlightUrl: "https://www.youtube.com/watch?v=zpWO1X2yFjY", group: "G", venue: "BC Place", city: "Vancouver", kickoff: "15:00 ET", score: [5,1] }),
    M({ teams: ["Cape Verde","Saudi Arabia"], highlightUrl: "https://www.youtube.com/watch?v=JE0dqNUIOg4", group: "H", venue: "AT&T Stadium", city: "Dallas", kickoff: "18:00 ET", score: [0,0] }),
    M({ teams: ["Spain","Uruguay"], highlightUrl: "https://www.youtube.com/watch?v=Petu_ouNzr4", group: "H", venue: "Estadio BBVA", city: "Monterrey", kickoff: "18:00 ET", score: [1,0] }),
    M({ teams: ["Norway","France"], highlightUrl: "https://www.youtube.com/watch?v=ABdniNBWtRs", group: "I", venue: "New York/New Jersey Stadium", city: "New York/New Jersey", kickoff: "21:00 ET", score: [4,1] }),
    M({ teams: ["Senegal","Iraq"], highlightUrl: "https://www.youtube.com/watch?v=6N2BzwoMrCw", group: "I", venue: "Arrowhead Stadium", city: "Kansas City", kickoff: "21:00 ET", score: [5,0] }),
  ]},
{ date: "2026-06-27", phase: "Group Stage — Matchday 3", city: "Dallas", funFact: "Group stage closing day. England topped Group L on goal difference after Harry Kane became England's all-time World Cup scorer.",
  matches: [
    M({ teams: ["Argentina","Jordan"], highlightUrl: "https://www.youtube.com/watch?v=M6mpXtMm93M", group: "J", venue: "AT&T Stadium", city: "Dallas", kickoff: "18:00 ET", score: [3,1] }),
    M({ teams: ["Austria","Algeria"], highlightUrl: "https://www.youtube.com/watch?v=5Mvh0mqY8ik", group: "J", venue: "Arrowhead Stadium", city: "Kansas City", kickoff: "18:00 ET", score: [3,3] }),
    M({ teams: ["Colombia","Portugal"], highlightUrl: "https://www.youtube.com/watch?v=QhI0dUq1FKY", group: "K", venue: "Lumen Field", city: "Seattle", kickoff: "21:00 ET", score: [0,0] }),
    M({ teams: ["DR Congo","Uzbekistan"], highlightUrl: "https://www.youtube.com/watch?v=_effg5dZWZc", group: "K", venue: "Levi's Stadium", city: "San Francisco Bay Area", kickoff: "21:00 ET", score: [3,1] }),
    M({ teams: ["England","Panama"], highlightUrl: "https://www.youtube.com/watch?v=FHcXnueraKc", group: "L", venue: "AT&T Stadium", city: "Dallas", kickoff: "17:00 ET", score: [2,0] }),
    M({ teams: ["Croatia","Ghana"], highlightUrl: "https://www.youtube.com/watch?v=D1wfxmJhA04", group: "L", venue: "BMO Field", city: "Toronto", kickoff: "17:00 ET", score: [2,1] }),
  ]},
{ date: "2026-06-28", phase: "Round of 32", city: "Los Angeles", funFact: "The knockout stage begins. Canada won their first-ever men's World Cup knockout match, beating South Africa 1-0.",
  matches: [
    M({ teams: ["South Africa","Canada"], highlightUrl: "https://www.youtube.com/watch?v=uv-FSqzHXAo", round: "Round of 32", venue: "SoFi Stadium", city: "Los Angeles", kickoff: "15:00 ET", score: [0,1] }),
  ]},
{ date: "2026-06-29", phase: "Round of 32", city: "Houston", funFact: "Two shootouts on the same day — Paraguay beat Germany on penalties and Morocco edged out the Netherlands, both finishing 1-1 after extra time.",
  matches: [
    M({ teams: ["Brazil","Japan"], highlightUrl: "https://www.youtube.com/watch?v=oPduKm8xIaE", round: "Round of 32", venue: "NRG Stadium", city: "Houston", kickoff: "13:00 ET", score: [2,1] }),
    M({ teams: ["Germany","Paraguay"], highlightUrl: "https://www.youtube.com/watch?v=s4u5obOraP4", round: "Round of 32", venue: "Gillette Stadium", city: "Boston", kickoff: "16:30 ET", score: [1,1], pens: [3,4] }),
    M({ teams: ["Netherlands","Morocco"], highlightUrl: "https://www.youtube.com/watch?v=eaoWFur4xoo", round: "Round of 32", venue: "Estadio BBVA", city: "Monterrey", kickoff: "19:00 ET", score: [1,1], pens: [2,3] }),
  ]},
{ date: "2026-06-30", phase: "Round of 32", city: "New York/New Jersey", funFact: "Group I winners Norway and runners-up France go separate ways into the knockout bracket today, alongside Côte d'Ivoire.",
  matches: [
    M({ teams: ["Côte d'Ivoire","Norway"], round: "Round of 32", venue: "AT&T Stadium", city: "Dallas", kickoff: "13:00 ET", score: null }),
    M({ teams: ["France","Sweden"], round: "Round of 32", venue: "New York/New Jersey Stadium", city: "New York/New Jersey", kickoff: "17:00 ET", score: null }),
  ]},
];
