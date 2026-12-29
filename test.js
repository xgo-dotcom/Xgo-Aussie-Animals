"use strict";
/* Xgo Aussie Animals — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);
const count = (re) => (html.match(re) || []).length;

/* files */
["index.html","icon.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 9, "exactly 9 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("Joel Garland"), "license Joel Garland");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@mrj101-dotcom"), "codeowners");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").toLowerCase().includes("ask first"), "contributing ask first");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").includes("Xgo Aussie Animals"), "contributing named for this app");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").length > 500, "branch protection present");
ok(fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8").length > 300, "code of conduct present");

/* identity / style specs */
has("Xgo Aussie", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("radial-gradient(1.5px 1.5px", "nebula stars in rail");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("@media(max-width:640px){body{font-size:15px}", "phone 15px font");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big"); has("wmFloat", "watermark float animation");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
ok(count(/data:image\/webp;base64,/g) >= 2, "icon embedded base64 x2 (favicon+watermark)");
has('rel="icon"', "favicon");
has("prefers-reduced-motion", "reduced motion");
has("animation:none!important", "reduced motion kills animation");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Aussie Animals works diagram"', "diagram aria");
["Meet the animals","Explore habitats","Read the signs","Log your sighting"].forEach(s => has(s, "diagram step " + s));
ok(count(/<svg /g) >= 2, ">=2 svg diagrams (picture guide + habitats)");
ok(count(/›<\/text>/g) >= 3, "diagram arrows");
has("Honest caption:", "diagram honest caption");
has("not a map, a live sighting feed", "diagram caption honest");

/* pages + rail */
["guide","animals","library","habitats","tracks","safety","quiz","log","links","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function");
["animals","library","habitats","tracks","safety","quiz","log","links","guide"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));
ok(count(/data-goto=/g) >= 10, ">=10 goto buttons");

/* guide content */
["marsupials","monotremes","endemism","Gondwana","pouch","lay eggs","~87%","Placental mammals",
 "found nowhere else","platypus and the short-beaked echidna"].forEach(s => has(s, "guide: " + s));

/* animals catalogue */
["Red kangaroo","Koala","Common wombat","Platypus","Short-beaked echidna","Emu",
 "Laughing kookaburra","Quokka","Tasmanian devil","Southern cassowary","Blue-tongue lizard",
 "Sugar glider","Numbat","Superb lyrebird","Greater bilby","Saltwater crocodile"]
 .forEach(s => has(s, "animal " + s));
["Osphranter rufus","Phascolarctos cinereus","Vombatus ursinus","Ornithorhynchus anatinus",
 "Tachyglossus aculeatus","Dromaius novaehollandiae","Dacelo novaeguineae","Setonix brachyurus",
 "Sarcophilus harrisii","Casuarius casuarius","Tiliqua scincoides","Petaurus breviceps",
 "Myrmecobius fasciatus","Menura novaehollandiae","Macrotis lagotis","Crocodylus porosus"]
 .forEach(s => has(s, "scientific name " + s));
ok(count(/group:"marsupial"/g) === 8, "8 marsupials");
ok(count(/group:"monotreme"/g) === 2, "2 monotremes");
ok(count(/group:"bird"/g) === 4, "4 birds");
ok(count(/group:"reptile"/g) === 2, "2 reptiles");
ok(count(/habitat:"/g) === 16, "16 animals with habitat");
ok(count(/diet:"/g) === 16, "16 animals with diet");
ok(count(/size:"/g) === 16, "16 animals with size");
ok(count(/tip:"/g) === 16, "16 animals with watching tip");
["all","marsupial","monotreme","bird","reptile"].forEach(g => has('data-group="' + g + '"', "group filter " + g));
has("animalSearch", "animal search"); has("renderAnimals", "animal render fn");
has("showAnimal", "animal detail fn"); has("look, don't touch", "wildlife respect");
["cube-shaped","venomous spur","50 km/h","fingerprints","seed"].forEach(s => has(s, "animal fact: " + s));

/* habitats */
["Bush &amp; woodland","Rainforest","Desert &amp; arid zone","Coast &amp; islands","Wetlands &amp; rivers",
 "Spinifex","billabongs","Rottnest"].forEach(s => has(s, "habitat: " + s));
has('aria-label="Australian habitats diagram"', "habitats diagram aria");
has("Not a map", "habitats diagram honest");
has("showHabitat", "habitat fn"); has("habitatGrid", "habitat grid"); has("habitatDetail", "habitat detail");

/* tracks & signs */
["Tracks:","Scats (droppings):","Scratches","Sounds:","Feeding signs:","binoculars",
 "Go slow and quiet","dawn","dusk","nocturnal"].forEach(s => has(s, "tracks: " + s));
["dawn","day","dusk","night"].forEach(t => has('data-time="' + t + '"', "time button " + t));
has("showTime", "time fn"); has("timeDetail", "time detail");
has("not a sighting forecast", "time guide honest");

/* safety */
["Keep your distance","Never feed wild animals","protected by law","WIRES","local wildlife rescue",
 "look, don't touch","000","crocodiles","saltwater crocodiles","licensed carer",
 "General education only","not first-aid"].forEach(s => has(s, "safety: " + s));

/* quiz data */
const quizBlock = html.match(/const QUIZ=\[([\s\S]*?)\];/)[1];
ok((quizBlock.match(/\{q:/g) || []).length === 8, "8 quiz questions");
ok((quizBlock.match(/why:/g) || []).length === 8, "8 quiz explanations");
[...quizBlock.matchAll(/c:(\d)/g)].forEach((m,i) => ok(+m[1] >= 0 && +m[1] <= 2, "quiz answer index valid q" + (i+1)));
has("renderQuiz", "quiz fn"); has("quizRestart", "quiz restart"); has("quizScore", "quiz score");

/* log */
["logDate","logWhat","logWhere","logCount","logNotes","logAdd","logExport","logCopy","logClear","logList","logTotal","logKinds"]
 .forEach(id => { has('id="' + id + '"', "log control #" + id);
   ok(html.includes('$("#' + id + '")'), "js uses #" + id); });
has("localStorage", "log saved locally"); has("xgo-aussie-animals-log", "log storage key");
has("xgo-aussie-animals-log.json", "export filename"); has("createObjectURL", "export download");
has("navigator.clipboard", "copy buttons"); has("esc(", "html escaping for log");
has("data-del", "log delete per item");

/* interactive wiring */
["animalGrid","animalDetail","groupRow","habitatGrid","habitatDetail","timeRow","timeDetail","quizBox","linkList","linkDetail","libraryCard","copyLibraryLink","libraryCopyStatus","insightList","insightName","insightDate","insightDesc","insightUrl","insightSee","insightOpen","copyInsightLink","insightCopyStatus"]
 .forEach(id => { has('id="' + id + '"', "control #" + id);
   ok(html.includes('$("#' + id + '")') || html.includes("#" + id), "js uses #" + id); });
has("addEventListener", "event listeners");
ok(count(/addEventListener/g) >= 20, ">=20 listeners (every button works)");
["frontInsights","libraryLinkDetail","libraryUrl","libraryOpen","insightLinkDetail"]
 .forEach(id => has('id="' + id + '"', "static detail/control #" + id));
has("showLink", "link fn"); has("renderLog", "log fn"); has("copyLink", "copy link button");


/* library + live insights + front card */
has('data-page="library"><span class="ic">📚</span>Library', "left rail Library icon");
has('id="frontInsights"', "front page live insights card");
["Library live insights","Snapshot checked 28 December 2026","not live sightings",
 "ALA Newsletter and Director’s Update","18 December 2026",
 "January–March 2027 outlook","Open Library insights",
 "Australian Animals Library","Atlas of Living Australia (ALA)",
 "How to use the library","Species profiles","Records &amp; maps",
 "does <b>not</b> fetch a live feed","does <b>not</b> show live sightings",
 "ALA Newsletter — December 2026","ALA News &amp; Media",
 "enquiry replies may be delayed until 4 January 2027",
 "Bureau of Meteorology — January to March 2027 first look",
 "temperatures are very likely to be above average",
 "DCCEEW — Urban Rivers and Catchments Program","Updated 16 December 2026",
 "WIRES — Extreme Heat Wildlife Factsheet",
 "Summer seasonal tips — 28 December 2026","Watch in cooler hours",
 "Water on extreme-heat days","shallow, clean water in shade",
 "never add sugar or electrolytes","Know heat-stress signs",
 "Slow down at dawn &amp; dusk","Don’t handle or feed",
 "Dated snapshot, not live advice","copyUrlWithFallback",
 "copyLibraryLink","showInsight","selectedInsight","copyInsightLink",
 "execCommand(\"copy\")","Copy this link: "]
 .forEach(x => has(x, "library/insights: " + x.slice(0,48)));
ok(count(/data-insight=/g) === 5, "5 dated insight link cards");
ok(count(/data-goto="library"/g) >= 3, "library goto from front/help/tiles");
has('id="libraryCard" href="https://www.ala.org.au/"', "library card ALA href");
has('id="libraryOpen" href="https://www.ala.org.au/"', "library open ALA href");
has('id="insightOpen" href="https://www.ala.org.au/blogs-news/ala-newsletter-december-2026/"', "insight open prefilled");
ok(readme.includes("left-rail 📚 Library"), "readme library rail");
ok(readme.includes("front-page Library live insights card"), "readme front insights");
ok(readme.includes("snapshot checked\n  28 December 2026") || readme.includes("28 December 2026"), "readme insights date");
ok(readme.includes("fetches no live feed"), "readme no live feed");

/* links: official allowlist only */
const urls = [...html.matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]);
const allowed = ["https://www.ala.org.au/",
 "https://www.ala.org.au/blogs-news/ala-newsletter-december-2026/",
 "https://www.ala.org.au/blog/",
 "https://www.bom.gov.au/video/long-range-forecast-first-look-january-to-march-2027",
 "https://www.dcceew.gov.au/environment/biodiversity/conservation/urban-rivers-catchments-program",
 "https://www.wires.org.au/wildlife-information/emergency-advice/extreme-heat-factsheet",
 "https://www.dcceew.gov.au/environment/biodiversity","https://www.environment.gov.au/",
 "https://www.australia.gov.au/","https://parksaustralia.gov.au/","https://www.wires.org.au/"];
const paymentLinkRe = /^https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s"\'<]+$/;
urls.forEach(u => ok(allowed.includes(u) || paymentLinkRe.test(u), "only allowed url (official or Stripe/PayPal subscription): " + u));
ok(new Set(urls.filter(u => !paymentLinkRe.test(u))).size === allowed.length, "all 11 official links present");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
allowed.forEach(u => ok(urls.includes(u), "official link present: " + u));
has("OFFICIAL", "official label");
has("target='_blank'", "links new tab"); has("rel='noopener noreferrer'", "links noopener");
hasnt("preventDefault", "links not blocked (no preventDefault)");

/* honest limits, no fake claims */
["Guide only — not live sightings","does <b>not</b> show live sightings",
 "protected by law","WIRES","No identification guarantee","does not use your GPS",
 "Not affiliated","in this browser only","typical values","cannot guarantee"]
 .forEach(s => has(s, "honest: " + s.slice(0,40)));
["live sightings near you","animal spotted at","guaranteed sighting","GPS location detected",
 "official government app","real-time tracking enabled","identify this animal:"]
 .forEach(s => hasnt(s, "no fake claim: " + s));
hasnt("<iframe", "no iframe"); hasnt("getUserMedia", "no camera");
hasnt("fetch(", "no network fetch"); hasnt("XMLHttpRequest", "no xhr");
hasnt("geolocation", "no geolocation API");
ok(readme.includes("not live sightings"), "readme honest sightings");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("By Joel Garland"), "readme byline");
ok(readme.includes("AI-generated illustration"), "readme icon label");
ok(readme.includes("protected by law"), "readme protected species");
ok(readme.includes("WIRES"), "readme WIRES");
ok(readme.includes("16 searchable"), "readme catalogue count");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true; try { new Function(script); } catch (e) { compiles = false; console.log(e.message); }
ok(compiles, "inline JS compiles");
ok(!html.includes("__ICON_B64__"), "icon placeholder replaced");
ok(html.length < 600000, "single file size sane (" + html.length + ")");


/* animal pictures in Library + cards */
has("Animal picture library", "library picture gallery heading");
has('id="libraryGallery"', "library gallery container");
has("ANIMAL_PICS", "embedded animal pictures array");
ok(count(/data:image\/webp;base64,/g) >= 18, "16 animal pics + icon x2 embedded");
["Red kangaroo","Koala","Common wombat","Platypus","Emu","Quokka"].forEach(n=>has(n,"picture animal "+n));
has("AI-generated illustration — not a photograph", "pictures labelled AI not photograph");
has("animal-pic", "card picture class"); has("detail-pic", "detail picture class");
has("data-library-animal", "library picture tap opens card");
has("Tap a picture to open its animal card", "library picture tap guidance");
ok(readme.includes("animal picture"), "readme picture library");
ok(readme.includes("320×240 WebP"), "readme picture compression");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
