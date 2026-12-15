// Starting league: the NWCAA's 65 founding schools with softball, in the
// 2030 season after women's athletic departments formed their own
// association. Schools, colors and conferences are the commissioner's
// founding list (the NWCAA Dynasty hub's js/directory.js, Dec. 2026); realign
// in the offseason, or before the first game from each team page.
//
// Ratings (OVR; split into OFF / PIT / DEF a few points apart so teams have
// a style). Schools that were in AAU Softball keep its ratings (the 2026
// seasons: Texas beat Texas Tech for the title, 93; UCLA reached the WCWS).
// The other 40 are estimates of each program's usual level on that scale:
// Oklahoma 91, Texas Tech (2026 runner-up) 89, Tennessee and Florida State 86
// ... Delaware State 48; Minnesota Duluth is a Division II program in real life.
// Head coaches: AAU Softball's list, and for the other schools each program's
// head coach as of 2025-26 where known (general knowledge). Not found, so the
// job starts open (hire on the Coaches page): Louisville, Boston College, Villanova, Dayton, Colgate, Delaware, Florida Gulf Coast, Rice, Long Beach State, Loyola Marymount, San Jose State, Long Island, California Baptist, Delaware State, Wagner, Cincinnati.
// Fields not named yet (set them on each team page): Villanova, Dayton, Colgate, Delaware, Rice, Long Island, California Baptist, Delaware State, Wagner, Cincinnati.

import { DEFAULT_LOGOS } from './logo-import.js?v=20261214175700';
import { foundingChanges, playsHere } from './founding.js?v=20261214175700';
// For the tests: the same module instance the app uses.
export { setFounding } from './founding.js?v=20261214175700';

export const START_YEAR = 2030;

// One league: softball. `side` stays 'softball' so the code matches AAU
// Softball's (its baseball side is gone).
export const SIDES = {
  softball: { label: 'Softball', name: 'NWCAA Softball' },
  baseball: { label: 'Softball', name: 'NWCAA Softball' },
};
export const sideOf = () => 'softball';

// The NWCAA's conferences. Pac-10, Big Ten and WAC logos are the ones the
// owner picked for the AAU apps (linked); the rest are drawn for this
// dynasty (img/conf/, tools/nwcaa_conf_logos.py).
export const CONF_LOGO_LINKS = {
  wac: 'https://content.sportslogos.net/logos/153/4669/full/western_athletic_conference_logo_primary_19922010.png',
  bigten: 'https://content.sportslogos.net/logos/153/4661/full/big_ten_conference_logo_primary_20115933.png',
  pac10: 'https://content.sportslogos.net/logos/153/4945/full/pacific-10_conference_logo_wordmark_1995_sportslogosnet-1134.png',
};
const L = f => CONF_LOGO_LINKS[f] || `img/conf/${f}.svg`;
export const CONFERENCES = {
  "Pac-10": { abbr: "PAC", color: "#00539F", altColor: "#FFB81C", logo: L('pac10') },
  "Big 12": { abbr: "B12", color: "#C8102E", altColor: "#FFFFFF", logo: L('big12') },
  "SEC": { abbr: "SEC", color: "#0B2240", altColor: "#C99700", logo: L('sec') },
  "Big Ten": { abbr: "B1G", color: "#0088CE", altColor: "#FFFFFF", logo: L('bigten') },
  "ACC": { abbr: "ACC", color: "#013CA6", altColor: "#FFFFFF", logo: L('acc') },
  "Big East": { abbr: "BE", color: "#C4003E", altColor: "#FFFFFF", logo: L('bigeast') },
  "Northeast Conference": { abbr: "NEC", color: "#2E7D32", altColor: "#FFFFFF", logo: L('nec') },
  "Conference-USA": { abbr: "CUSA", color: "#6B2C91", altColor: "#FFFFFF", logo: L('cusa') },
  "WAC": { abbr: "WAC", color: "#008080", altColor: "#FFFFFF", logo: L('wac') },
};

// [school, conference, abbr, mascot, color, altColor, OVR, home field, city, head coach]
export const SOFTBALL_TEAMS = [
  ["Stanford", "Pac-10", "STAN", "Cardinal", "#8C1515", "#FFFFFF", 83, "Boyd & Jill Smith Family Stadium", "Stanford, Calif.", "Jessica Allister"],
  ["California", "Pac-10", "CAL", "Golden Bears", "#003262", "#FDB515", 70, "Levine-Fricke Field", "Berkeley, Calif.", "Steve Singleton"],
  ["UCLA", "Pac-10", "UCLA", "Bruins", "#2D68C4", "#F2A900", 90, "Easton Stadium", "Los Angeles, Calif.", "Kelly Inouye-Perez"],
  ["Oregon", "Pac-10", "ORE", "Ducks", "#154733", "#FEE123", 82, "Jane Sanders Stadium", "Eugene, Ore.", "Melyssa Lombardi"],
  ["Arizona", "Pac-10", "ARIZ", "Wildcats", "#0C234B", "#AB0520", 82, "Rita Hillenbrand Memorial Stadium", "Tucson, Ariz.", "Caitlin Lowe"],
  ["Arizona State", "Pac-10", "ASU", "Sun Devils", "#8C1D40", "#FFC627", 85, "Alberta B. Farrington Softball Stadium", "Tempe, Ariz.", "Megan Bartlett"],
  ["Utah", "Pac-10", "UTAH", "Utes", "#CC0000", "#FFFFFF", 72, "Dumke Family Softball Stadium", "Salt Lake City, Utah", "Amy Hogue"],
  ["BYU", "Pac-10", "BYU", "Cougars", "#002E5D", "#FFFFFF", 72, "Gail Miller Field", "Provo, Utah", "Gordon Eakin"],
  ["Texas", "Big 12", "TEX", "Longhorns", "#BF5700", "#FFFFFF", 93, "Red and Charline McCombs Field", "Austin, Texas", "Mike White"],
  ["Texas A&M", "Big 12", "TAMU", "Aggies", "#500000", "#FFFFFF", 83, "Davis Diamond", "College Station, Texas", "Trisha Ford"],
  ["Oklahoma", "Big 12", "OU", "Sooners", "#841617", "#FDF9D8", 91, "Love's Field", "Norman, Okla.", "Patty Gasso"],
  ["Nebraska", "Big 12", "NEB", "Cornhuskers", "#E41C38", "#FFFFFF", 78, "Bowlin Stadium", "Lincoln, Neb.", "Rhonda Revelle"],
  ["Arkansas", "SEC", "ARK", "Razorbacks", "#9D2235", "#FFFFFF", 84, "Bogle Park", "Fayetteville, Ark.", "Courtney Deifel"],
  ["Ohio State", "Big Ten", "OSU", "Buckeyes", "#BB0000", "#666666", 71, "Buckeye Field", "Columbus, Ohio", "Kirin Kumar"],
  ["Michigan", "Big Ten", "MICH", "Wolverines", "#00274C", "#FFCB05", 77, "Carol Hutchins Stadium", "Ann Arbor, Mich.", "Bonnie Tholl"],
  ["Wisconsin", "Big Ten", "WIS", "Badgers", "#C5050C", "#FFFFFF", 72, "Goodman Softball Complex", "Madison, Wis.", "Yvette Healy"],
  ["Minnesota", "Big Ten", "MINN", "Golden Gophers", "#7A0019", "#FFCC33", 70, "Jane Sage Cowles Stadium", "Minneapolis, Minn.", "Gretta Melsted"],
  ["Iowa", "Big Ten", "IOWA", "Hawkeyes", "#000000", "#FFCD00", 66, "Bob Pearl Softball Field", "Iowa City, Iowa", "Stacy May-Johnson"],
  ["Northwestern", "Big Ten", "NU", "Wildcats", "#4E2A84", "#FFFFFF", 74, "Sharon J. Drysdale Field", "Evanston, Ill.", "Kate Drohan"],
  ["Notre Dame", "Big Ten", "ND", "Fighting Irish", "#0C2340", "#C99700", 71, "Melissa Cook Stadium", "Notre Dame, Ind.", "Kris Ganeff"],
  ["Penn State", "Big Ten", "PSU", "Nittany Lions", "#041E42", "#FFFFFF", 68, "Beard Field", "University Park, Pa.", "Clarisa Crowell"],
  ["Maryland", "ACC", "MD", "Terrapins", "#E03A3E", "#FFD520", 67, "Robert E. Taylor Stadium", "College Park, Md.", "Lauren Karn"],
  ["Florida", "SEC", "FLA", "Gators", "#0021A5", "#FA4616", 88, "Katie Seashole Pressly Softball Stadium", "Gainesville, Fla.", "Tim Walton"],
  ["Florida State", "ACC", "FSU", "Seminoles", "#782F40", "#CEB888", 86, "JoAnne Graf Field", "Tallahassee, Fla.", "Lonni Alameda"],
  ["Georgia", "SEC", "UGA", "Bulldogs", "#BA0C2F", "#000000", 82, "Jack Turner Stadium", "Athens, Ga.", "Tony Baldwin"],
  ["LSU", "SEC", "LSU", "Tigers", "#461D7C", "#FDD023", 85, "Tiger Park", "Baton Rouge, La.", "Beth Torina"],
  ["Tennessee", "SEC", "TENN", "Lady Vols", "#FF8200", "#58595B", 86, "Sherri Parker Lee Stadium", "Knoxville, Tenn.", "Karen Weekly"],
  ["Alabama", "SEC", "ALA", "Crimson Tide", "#9E1B32", "#FFFFFF", 84, "Rhoads Stadium", "Tuscaloosa, Ala.", "Patrick Murphy"],
  ["Auburn", "SEC", "AUB", "Tigers", "#0C2340", "#E87722", 76, "Jane B. Moore Field", "Auburn, Ala.", "Mickey Dean"],
  ["Kentucky", "SEC", "UK", "Wildcats", "#0033A0", "#FFFFFF", 78, "John Cropp Stadium", "Lexington, Ky.", "Rachel Lawson"],
  ["Louisville", "ACC", "LOU", "Cardinals", "#AD0000", "#000000", 74, "Ulmer Stadium", "Louisville, Ky.", ""],
  ["South Carolina", "SEC", "SC", "Gamecocks", "#73000A", "#000000", 78, "Beckham Field", "Columbia, S.C.", "Ashley Chastain Bruder"],
  ["Clemson", "ACC", "CLEM", "Tigers", "#F56600", "#522D80", 84, "McWhorter Stadium", "Clemson, S.C.", "John Rittman"],
  ["North Carolina", "ACC", "UNC", "Tar Heels", "#7BAFD4", "#13294B", 72, "Anderson Softball Stadium", "Chapel Hill, N.C.", "Megan Smith"],
  ["Duke", "ACC", "DUKE", "Blue Devils", "#00539B", "#FFFFFF", 85, "Duke Softball Stadium", "Durham, N.C.", "Marissa Young"],
  ["Virginia", "ACC", "UVA", "Cavaliers", "#232D4B", "#F84C1E", 81, "Palmer Park", "Charlottesville, Va.", "Joanna Hardin"],
  ["NC State", "ACC", "NCST", "Wolfpack", "#CC0000", "#000000", 72, "Dail Softball Stadium", "Raleigh, N.C.", "Shawn Rychcik"],
  ["Boston College", "Big East", "BC", "Eagles", "#98002E", "#BC9B6A", 62, "Harrington Athletics Village", "Chestnut Hill, Mass.", ""],
  ["UConn", "Big East", "CONN", "Huskies", "#000E2F", "#FFFFFF", 70, "Burrill Family Field", "Storrs, Conn.", "Laura Valentino"],
  ["Villanova", "Big East", "NOVA", "Wildcats", "#00205B", "#13B5EA", 64, "", "Villanova, Pa.", ""],
  ["Creighton", "Big East", "CREI", "Bluejays", "#005CA9", "#FFFFFF", 64, "Creighton Sports Complex", "Omaha, Neb.", "Brent Vigness"],
  ["Dayton", "Big East", "DAY", "Flyers", "#CE1141", "#004B8D", 60, "", "Dayton, Ohio", ""],
  ["Princeton", "Northeast Conference", "PRIN", "Tigers", "#E77500", "#000000", 64, "Cynthia Lynn Paul '94 Field", "Princeton, N.J.", "Lisa Van Ackeren"],
  ["Harvard", "Northeast Conference", "HARV", "Crimson", "#A51C30", "#FFFFFF", 58, "Soldiers Softball Field", "Cambridge, Mass.", "Jenny Rohn"],
  ["Colgate", "Northeast Conference", "COLG", "Raiders", "#821019", "#FFFFFF", 52, "", "Hamilton, N.Y.", ""],
  ["Delaware", "Northeast Conference", "DEL", "Blue Hens", "#00539F", "#FFD200", 62, "", "Newark, Del.", ""],
  ["James Madison", "Conference-USA", "JMU", "Dukes", "#450084", "#CBB677", 75, "Veterans Memorial Park", "Harrisonburg, Va.", "Loren LaPorte"],
  ["Liberty", "Conference-USA", "LIB", "Flames", "#002D62", "#C41230", 76, "Liberty Softball Stadium", "Lynchburg, Va.", "Dot Richardson"],
  ["Florida Gulf Coast", "Conference-USA", "FGCU", "Eagles", "#00285E", "#009CDE", 72, "FGCU Softball Complex", "Fort Myers, Fla.", ""],
  ["Rice", "Conference-USA", "RICE", "Owls", "#00205B", "#C1C6C8", 64, "", "Houston, Texas", ""],
  ["South Dakota State", "Conference-USA", "SDST", "Jackrabbits", "#0033A0", "#FFD100", 70, "Jackrabbit Softball Stadium", "Brookings, S.D.", "Krista Wood"],
  ["Minnesota Duluth", "Conference-USA", "UMD", "Bulldogs", "#7A0019", "#FFCC33", 58, "Bulldog Park", "Duluth, Minn.", "Jen Banford"],
  ["Hawaii", "WAC", "HAW", "Rainbow Wahine", "#024731", "#FFFFFF", 70, "Rainbow Wahine Softball Stadium", "Honolulu, Hawaii", "Bob Coolen"],
  ["Long Beach State", "WAC", "LBSU", "Beach", "#000000", "#FFC72A", 70, "Long Beach State Softball Complex", "Long Beach, Calif.", ""],
  ["Loyola Marymount", "WAC", "LMU", "Lions", "#AB0C2F", "#00205B", 68, "Smith Field", "Los Angeles, Calif.", ""],
  ["San Diego State", "WAC", "SDSU", "Aztecs", "#A6192E", "#000000", 70, "SDSU Softball Stadium", "San Diego, Calif.", "Stacey Nuveman Deniz"],
  ["UC Santa Barbara", "WAC", "UCSB", "Gauchos", "#003660", "#FEBC11", 60, "UCSB Campus Diamond", "Santa Barbara, Calif.", "Jo Evans"],
  ["San Jose State", "WAC", "SJSU", "Spartans", "#0055A2", "#E5A823", 62, "SJSU Softball Field", "San Jose, Calif.", ""],
  ["Baylor", "Big 12", "BU", "Bears", "#154734", "#FFB81C", 76, "Getterman Stadium", "Waco, Texas", "Glenn Moore"],
  ["Texas Tech", "Big 12", "TTU", "Red Raiders", "#CF4044", "#000000", 89, "Rocky Johnson Field", "Lubbock, Texas", "Gerry Glasco"],
  ["Long Island", "Northeast Conference", "LIU", "Sharks", "#69B3E7", "#FFC72C", 56, "", "Long Island, New York", ""],
  ["California Baptist", "Conference-USA", "CBU", "Lancers", "#002554", "#A37400", 72, "", "Riverside, Calif.", ""],
  ["Delaware State", "Northeast Conference", "DSU", "Hornets", "#CC2131", "#3A9BD9", 48, "", "Dover, Delaware", ""],
  ["Wagner", "Northeast Conference", "WAG", "Seahawks", "#00483A", "#B9BBBD", 54, "", "Staten Island, New York", ""],
  ["Cincinnati", "Big East", "CINCY", "Bearcats", "#E00122", "#000000", 64, "", "Cincinnati, Ohio", ""],
];

export const SITES = Object.fromEntries(SOFTBALL_TEAMS.map(r => [r[0], [r[7], r[8]]]));
export const COACHES = Object.fromEntries(SOFTBALL_TEAMS.filter(r => r[9]).map(r => [r[0], r[9]]));

// Names the logo lists may know a school by.
export const LOGO_ALIASES = { 'UConn': 'Connecticut', 'Long Island': 'LIU', 'Hawaii': "Hawai'i" };

// A school the commissioner adds on NWCAA Dynasty's Membership page starts
// at this rating in each category.
export const NEW_SCHOOL_RATING = 60;

function hashName(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; }

export function makeTeam({ school, conference, abbr, mascot = '', coach = '', coachId = null, color = '#555555', altColor = '#dddddd', off = 65, pit = 65, def = 65, stadium, city }) {
  const known = SITES[school] || [];
  return {
    school, conference, abbr: abbr || school.replace(/[^A-Za-z ]/g, '').split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase(),
    mascot, coach, coachId, color, altColor, off, pit, def, base: { off, pit, def }, logoOverride: null,
    stadium: stadium || known[0] || '', city: city || known[1] || '',
  };
}

// Gives a team its home field from SITES if it has none yet (older saves).
export function fillSite(t) {
  if (t.stadium !== undefined && t.city !== undefined) return;
  const known = SITES[t.school] || [];
  t.stadium ??= known[0] || '';
  t.city ??= known[1] || '';
}

// OVR -> OFF / PIT / DEF: each team leans a little one way (hitting,
// pitching or defense), keeping the same OVR (40% OFF, 40% PIT, 20% DEF).
export function splitOvr(school, ovr) {
  const h = hashName(school);
  const a = (h % 7) - 3, b = ((h >>> 4) % 7) - 3;
  const off = ovr + a, pit = ovr + b, def = Math.round(ovr - (0.4 * a + 0.4 * b) / 0.2);
  const c = x => Math.max(40, Math.min(99, x));
  return { off: c(off), pit: c(pit), def: c(def) };
}

// The starting teams: SOFTBALL_TEAMS, with the commissioner's founding-list
// changes from NWCAA Dynasty on top (js/founding.js): schools moved,
// restyled, added (at NEW_SCHOOL_RATING) or taken out (no conference, or no
// softball).
export function seedTeams() {
  const teams = {};
  for (const [school, conference, abbr, mascot, color, altColor, ovr, stadium, city, coach] of SOFTBALL_TEAMS) {
    teams[school] = makeTeam({ school, conference, abbr, mascot, coach, color, altColor, stadium, city, ...splitOvr(school, ovr) });
    // The AAU Dynasty's logos win over the automatic logo lists.
    teams[school].logoOverride = DEFAULT_LOGOS[school] || null;
  }
  for (const [school, x] of Object.entries(foundingChanges().schools)) {
    if (!playsHere(x)) { delete teams[school]; continue; }
    const t = teams[school] ||= makeTeam({ school, conference: x.conference, coach: '', off: NEW_SCHOOL_RATING, pit: NEW_SCHOOL_RATING, def: NEW_SCHOOL_RATING, city: x.city || '' });
    t.conference = x.conference;
    for (const k of ['abbr', 'mascot', 'color', 'altColor']) if (x[k]) t[k] = x[k];
    if (x.logo) t.logoOverride = x.logo;
    else t.logoOverride ??= DEFAULT_LOGOS[school] || null;
  }
  return teams;
}
// The conferences: data.js's, with the founding list's new or restyled ones.
export function conferencesFor() {
  const out = JSON.parse(JSON.stringify(CONFERENCES));
  for (const [c, x] of Object.entries(foundingChanges().conferences)) out[c] = { ...(out[c] || {}), abbr: x.abbr || out[c]?.abbr || c.slice(0, 4).toUpperCase(), color: x.color || out[c]?.color || '#5b2a86', altColor: x.altColor || out[c]?.altColor || '#ffffff', ...(x.logo ? { logo: x.logo } : {}) };
  return out;
}
