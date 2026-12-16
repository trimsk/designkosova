/* Brand symbols (from the DSN KSV brand book) and all site content, carried over from the previous site. */
const flower=(()=>{let d="";const n=8,R=37,r=13;for(let i=0;i<n;i++){const a=i/n*Math.PI*2-Math.PI/2,x=50+R*Math.cos(a),y=50+R*Math.sin(a);d+=`M${(x+r).toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 1 0 ${(x-r).toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 1 0 ${(x+r).toFixed(2)} ${y.toFixed(2)}Z`}return d+"M50 15A35 35 0 1 0 50.01 15Z"})();
const SYM={
  festival:'<path d="M50 0C52 40 60 48 100 50 60 52 52 60 50 100 48 60 40 52 0 50 40 48 48 40 50 0Z"/>',
  talk:'<path d="M31.6 6H68.4L94 31.6V68.4L68.4 94H31.6L6 68.4V31.6Z" fill="none" stroke="currentColor" stroke-width="11" stroke-linejoin="round"/>',
  shop:'<path d="M50 0C55 33 67 45 100 50 67 55 55 67 50 100 45 67 33 55 0 50 33 45 45 33 50 0Z"/>',
  factory:`<path fill-rule="nonzero" d="${flower}"/>`,
  academy:'<path d="M50 0L100 50 50 100 0 50Z"/>',
  urban:'<path d="M50 7L87 28.5V71.5L50 93 13 71.5V28.5Z" fill="none" stroke="currentColor" stroke-width="11" stroke-linejoin="round"/>'
};
// accent per initiative, taken from the brand book (2.1 Programs & Initiatives)
const ACC={festival:"#C0F048",talk:"#C09CFC",shop:"#F0C054",factory:"#60E4CC",academy:"#FC789C",urban:"#A8D8FC"};
const sym=(k,cls="")=>`<svg class="k ${cls}" style="--acc:${ACC[k]}" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${SYM[k]}</svg>`;

const E="hello@designkosova.org", PRESS="press@designkosova.org", IMG="assets/img/";
const INIT=[
 {k:"festival",n:"01",name:"Festival of Design",cat:"Annual Event",img:IMG+"milan-exhibit.jpg",
  line:"Kosovo's flagship design event: a week of exhibitions, talks and workshops in Pristina.",
  lede:"Kosovo's flagship design event: a week of exhibitions, talks and workshops transforming Pristina into a global design stage.",
  stats:[["7th","Edition in 2024"],["200+","Participants"],["12","Partner Venues"],["3K+","Visitors"]],
  h:"One Week That Changes Everything",
  body:["The Festival of Design is Kosovo's most significant cultural design event. Each year it transforms Pristina into a stage for design thinking, making, and dialogue, drawing practitioners from across the region and world.","The festival operates across multiple venues, from galleries and public squares to industrial spaces. Every edition is built around a central theme that responds to Kosovo's evolving cultural moment."],
  inc:["Public exhibitions across Pristina's cultural venues","International speaker programme and keynote talks","Open workshops for students and emerging practitioners","Collaborative installations with international partners","Shop Design market pop-up during festival week"],cta:"Explore"},
 {k:"talk",n:"02",name:"Talk for Design",cat:"Lectures",img:IMG+"the-rebel.jpg",
  line:"A curated lecture series connecting Kosovo's creatives with the world's sharpest design minds.",
  lede:"A curated lecture series opening Kosovo's creative community to the world's sharpest design minds: monthly talks, archived and free.",
  stats:[["40+","Talks to Date"],["80%","Sold Out Rate"],["12","Countries Represented"],["Free","For Students"]],
  h:"Ideas Worth Sharing",
  body:["Talk for Design is our ongoing lecture programme. Monthly sessions invite Kosovo-based and international practitioners to share work, process, and provocation, creating a continuous pulse of design knowledge in Pristina.","All talks are recorded and made freely available. We believe knowledge is a public resource, and that Kosovo's designers deserve access to the same conversations happening in London, Milan, or Amsterdam."],
  inc:["Monthly lectures with local and international guests","Recorded archive accessible to all","Post-lecture community discussions and networking","Student Q&A sessions with speakers","Partner collaborations with design schools"],cta:"Explore"},
 {k:"shop",n:"03",name:"Shop Design",cat:"Marketplace",img:IMG+"local-shapes.jpg",
  line:"Objects, prints, textiles and ceramics, all made by Kosovo's creative community.",cta:"Shop Now"},
 {k:"factory",n:"04",name:"Factory of Design",cat:"Lab",catLong:"Design Lab",img:IMG+"sonomi-sand-cube.jpg",
  line:"A research and prototyping lab commissioning experimental design projects.",
  lede:"A research and prototyping lab commissioning experimental design projects, bridging ideas and making, culture and industry.",
  stats:[["18","Projects Completed"],["6","Active Residencies"],["3","Industry Partners"],["2","Published Reports"]],
  h:"Where Ideas Become Objects",
  body:["The Factory of Design is DKF's research and making arm. It commissions applied design projects that respond to Kosovo's most pressing cultural, social, and urban challenges.","The Factory brings together designers, architects, engineers, and cultural thinkers in cross-disciplinary teams. Projects range from product prototypes and spatial interventions to design-led policy proposals."],
  inc:["Commissioned design research projects","Collaborative studio residencies","Prototyping support and fabrication access","Cross-disciplinary teams and methodology","Exhibition of outcomes at Festival of Design"],cta:"Explore"},
 {k:"academy",n:"05",name:"Academy of Design",cat:"Education",img:IMG+"bold-collection.jpg",
  line:"Kosovo's first structured design education programme, mentorship and intensive workshops.",
  lede:"Kosovo's first structured design education programme, mentorship, intensive workshops, and professional development for emerging practitioners.",
  stats:[["120","Students to Date"],["18","Mentors"],["4","Course Tracks"],["80%","Employment Rate"]],
  h:"Building Kosovo's Next Generation",
  body:["The Academy of Design is our most ambitious long-term investment: a structured education programme designed specifically for Kosovo's emerging designers. Part mentorship, part intensive training, part professional network.","The Academy runs in two tracks: a mentorship programme pairing students with established practitioners, and intensive short courses covering graphic design, product design, spatial design, and design research."],
  inc:["Mentorship pairings with established practitioners","Short courses in graphic, product, and spatial design","Exchange programme with DAE Eindhoven","Graduate showcase and portfolio development","Career placement support and studio connections"],cta:"Apply"},
 {k:"urban",n:"06",name:"Urban Design Lab",cat:"Urban",img:"https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1800&q=80&fit=crop",
  line:"A civic design initiative reimagining Pristina's public spaces.",
  lede:"A civic design initiative reimagining Pristina's public spaces, making design a tool for inclusive, community-driven urban development.",
  stats:[["8","Completed Projects"],["5","Municipalities"],["2K+","Community Participants"],["3","Awards Won"]],
  h:"Design for the City",
  body:["The Urban Design Lab applies design thinking to Pristina's most visible challenge: its public realm. Working with municipalities, communities, and urban planners, we co-design public spaces that reflect and serve Kosovo's people.","Our approach is participatory. We believe the people who use a space should have a voice in how it's designed. Every project begins with community consultation and ends with public accountability."],
  inc:["Public space redesign with city and community partners","Community co-design workshops and consultation","Research into Kosovo's built environment and heritage","Collaboration with Ministry of Urban Planning","Exhibition of proposals at Festival of Design"],cta:"Explore"}
];
const byK=k=>INIT.find(x=>x.k===k);
const PARTNERS=[["Design Academy Eindhoven","Netherlands","Academic Partner · Exchange programmes, joint education, student placements"],["Porto Design Factory","Portugal","Innovation Partner · Design research and methodology exchange"],["World Design Organization","International","Global Body · WDO member, access to 40+ countries and global design policy"],["iF Design Foundation","Germany","Awards & Recognition · iF Design Foundation partnership and visibility"],["Milan Design Week","Italy","Annual participation · Fuorisalone exhibitions since 2021"],["Dutch Design Week","Netherlands","Annual participation · World's largest design event"],["Dubai Design Week","UAE","MENA presence · Cross-cultural design dialogue"],["Kosovo Government","Kosovo","Civic partner · Urban planning and design policy integration"]];
const WEEKS=[
 {city:"Milan, Italy",name:"Milan Design Week",y:"2021",img:IMG+"milan-exhibit.jpg",d:"Fuorisalone exhibitions showcasing Kosovo's emerging design talent alongside global practitioners.",dl:"Fuorisalone exhibitions showcasing Kosovo's emerging design talent alongside global practitioners in the world's design capital."},
 {city:"Eindhoven, Netherlands",name:"Dutch Design Week",y:"2021",img:IMG+"sonomi-bloom.jpg",d:"The world's largest design event, where DKF connects with the international design community.",dl:"The world's largest design event and DKF's gateway to the European design community and DAE Eindhoven partnership hub."},
 {city:"Dubai, UAE",name:"Dubai Design Week",y:"2022",d:"Cross-cultural design dialogue, representing Kosovo in the MENA design scene.",dl:"Cross-cultural design dialogue, representing Kosovo in the fastest-growing design scene in the MENA region."}
];
const LIGHTFORM=[["studio96-bifrost","Studio 96","Bifrost Lamp"],["sonomi-sand-cube","Sonomi Atelier","Sand Cube"],["ss-bold-flower","Shape & Shade","Bold Lamp Flower"],["sonomi-terra","Sonomi Atelier","Terra"],["studio96-glod","Studio 96","Glod Table Lamp"],["ss-bold-octa","Shape & Shade","Bold Lamp Octa"],["sonomi-terra-stripe","Sonomi Atelier","Terra"],["ss-bold-star","Shape & Shade","Bold Lamp Star"]];
const PRODUCTS=[
 ["Sticker Sheet","DKF Editions",3,"paper","byus","sticker-sheet","Twenty-four die-cut vinyl stickers, every one built from the same rhombus. Solids, wireframes, halves, grids. The cheapest way to leave with the whole system in your pocket."],
 ["Centimetre Ruler","DKF Editions",4,"objects","byus","ruler","Thirty printed stripes, each exactly one centimetre, cycling through the six initiative colours — so the graphic is the scale. Recycled plastic, flecked. The Albanian alphabet runs along the reverse."],
 ["Six Marks Keyring","DKF Editions",8,"carry","byus","colour-tags","All six initiatives as anodised aluminium tags on one steel ring. Take the ones you belong to, leave the rest at the counter."],
 ["Octahedron Candle","DKF Collective",12,"home","byus","octahedron-candle","The mark cast in unscented wax and stood on its point. Burns down through its own geometry; comes with a turned brass dish."],
 ["Grid Notebook","DKF Press",14,"paper","byus","grid-notebook","A5, 160 pages of 5mm grid, cloth-bound in cobalt with the mark blocked in gold foil. Opens flat."],
 ["Construction Tea Towel","DKF Collective",16,"home","byus","tea-towel","The setting-out drawing behind the mark — the circles, the guide lines, the tick marks — printed in one cobalt ink on undyed organic cotton. The working drawing, not the finished logo."],
 ["Circle Trivet","DKF Collective",18,"home","byus","flower-trivet","The six construction circles that generate the rhombus, cast as a single loop of silicone. Heatproof to 230°C."],
 ["Enamel Mug","DKF Collective",19,"home","byus","enamel-mug","Vitreous enamel on steel with a navy rim, the mark fired straight into the glaze. Takes a drop, keeps the chip."],
 ["Diamond Tote","DKF Collective",20,"carry","byus","diamond-tote","Heavy natural canvas with a woven label at the side seam rather than a print across the front. Big enough for an A2 rolled.","situ-rail"],
 ["Solids Mug","DKF Collective",20,"home","byus","solids-mug","Matte stoneware thrown and glazed in Prishtina, the octahedron drawn around the body in a single unbroken line."],
 ["Dip Mug","DKF Collective",22,"home","byus","dip-mug","Off-white stoneware with a cobalt reactive glaze poured from the rim and left to break where it will. Nothing is printed on it — the glaze is the whole design, and no two break alike.","situ-shelf"],
 ["Unfolding the Mark","DKF Press",24,"paper","byus","unfolding-booklet","Forty-eight pages on how one rhombus became a system: the geometry, the nets, and the rule behind each of the six symbols."],
 ["Six Marks Pin Set","DKF Editions",32,"objects","byus","symbol-pin-set","All six initiative symbols in hard enamel on one card — Festival, Talk, Shop, Factory, Academy, Urban. The set is the product; singles are a counter purchase."],
 ["Six Stars","DKF Press",34,"prints","byus","six-stars","Kosovo's flag carries six stars; the foundation runs six initiatives. Each drawn as a solid in its own colour, rising in an arc. A2, risograph."],
 ["Prishtina, Ninety-Nine Domes","DKF Press",36,"prints","byus","poster-prishtina","The National Library reduced to its lattice and its domes. A building people argue about, drawn as pure pattern. A2, screenprint."],
 ["Prizren, Stone and Water","DKF Press",36,"prints","byus","poster-prizren","The old bridge, the river and the fortress above it, flattened into three colours and one long diagonal. A2, screenprint."],
 ["Peja, Rugova","DKF Press",36,"prints","byus","poster-peja","The canyon walls above Peja as stacked planes of colour, cut by the thin line of the road. A2, screenprint."],
 ["Mark Cap","DKF Collective",38,"wear","byus","cap","Heavyweight organic twill in cobalt, the mark worked in off-white satin stitch with the eyelets embroidered to match. Nothing printed anywhere on it."],
 ["Mark Tee","DKF Collective",39,"wear","byus","tee","Off-white heavyweight cotton, the mark screen-printed large in water-based cobalt so it sits in the weave rather than on top of it. Softens, does not crack."],
 ["Mark Cube","DKF Editions",42,"objects","byus","mark-cube","Six faces, six marks. A weighted twist puzzle that takes the symbol set apart and lets you put it back together."],
 ["Studio Mug","Dhé by Granita",45,"home","byus","studio-mug","Thrown by hand in Prishtina and painted freehand in cobalt underglaze, one mug at a time. The stroke varies, the pigment pools where the brush turned, and the base is left raw. Limited run, no two alike."],
 ["Woven Cushion","DKF Collective",52,"home","byus","cushion","Jacquard-woven wool in off-white and cobalt — the mark built from the weave itself, so the edges step where the threads interlock. Cover only; inner sold separately."],
 ["Gift Set","DKF Collective",55,"home","byus","gift-set","A stoneware bud vase, a turned brass holder and two tapers in a box blind-embossed with the mark. No ink on the box at all — just the impression, catching the light.","pack-box"],
 ["Octahedron Paperweight","DKF Editions",68,"objects","byus","octahedron-paperweight","The mark is a rhombus, and a rhombus is an octahedron seen head-on. Cast solid and lacquered cobalt: the logo returned to three dimensions."],
 ["Six Cups","DKF Collective",89,"home","byus","six-cups","Stacking espresso cups, one per initiative colour, the six stacking into a single column. Sold only as a set — singles are a counter purchase in Prishtina.","situ-cups"],
 ["Ridge Edition","DKF Press",140,"prints","byus","riso-edition","Two spot inks, one pass each, on uncoated deckle-edged stock. Where the pink and the cobalt overlap they make a third colour the press never mixed. Edition of fifty, numbered and signed in pencil.","situ-bin"],
 ["Ridge Vessel","Arta Krasniqi",96,"home","brand","ridge-vessel","Hand-thrown stoneware with a ridged body and a glazed rim, made in a studio outside Gjakova."],
 ["Arc Lamp","Luan Galica",185,"home","brand","arc-lamp","A spun brass shade on a slender stem. Warm, direct light for a desk or a side table."],
 ["Lace Throw","Artizana KS",240,"home","brand","lace-throw","Lambswool woven on a Prizren loom, its diamond pattern lifted from traditional Kosovar lace."],
 ["Corner Stool","Drita Veseli",275,"home","brand","corner-stool","Solid beech, painted, with the seat left raw. Stacks, and takes a knock."]
].map(([n,m,p,c,s,art,d,situ],i)=>({i,n,m,p,c,s,d,slug:n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),img:`/assets/shop/${art}.jpg`,img2:situ?`/assets/shop/${situ}.jpg`:null}));
// local sponsors & supporters (brand book, "Local Sponsors & Supporters")
const SPONSORS=["Shape & Shade","Fitore Syla","Dhé by Granita","Erëmira","Arti n'Lesh","Trefekta","Lighthouse","Kreativ","Dutch"];
const CATS=[["objects","Objects"],["prints","Prints"],["paper","Paper"],["home","Home"],["carry","Carry"],["wear","Wear"]];
const PRICES=[["0-25","Under €25"],["25-50","€25 – €50"],["50-100","€50 – €100"],["100-99999","€100+"]];
const DISC=["Architecture","Brand Design","Ceramics","Graphic Design","Illustration","Industrial Design","Interior Design","Motion Design","Photography","Product Design","Textile Design","UX Design"];
const PEOPLE=[["Graphic Design","Blerta Hoxha","Festival of Design 2023"],["Industrial Design","Luan Galica","Factory of Design 2022"],["Architecture","Arjeta Berisha","Urban Design Lab 2023"],["Photography","Fisnik Krasniqi","Festival of Design 2022"],["Illustration","Nita Gashi","Talk for Design 2023"],["UX Design","Arlind Morina","Academy of Design 2023"],["Textile Design","Valdete Shala","Shop Design 2022"],["Motion Design","Besart Tahiri","Festival of Design 2023"],["Brand Design","Elona Kuqi","Factory of Design 2023"],["Ceramics","Ardita Fazliu","Shop Design 2023"],["Architecture","Mentor Aliu","Urban Design Lab 2022"],["Graphic Design","Drita Osmani","Talk for Design 2022"],["Product Design","Granit Hyseni","Academy of Design 2022"],["Photography","Albana Kelmendi","Festival of Design 2022"],["Illustration","Liridona Bajrami","Talk for Design 2023"],["Interior Design","Vjosa Rexhepi","Urban Design Lab 2023"],["Brand Design","Faton Xhemajli","Factory of Design 2022"],["Motion Design","Saranda Hoxhaj","Academy of Design 2023"],["Ceramics","Antigona Bytyqi","Shop Design 2023"],["UX Design","Driton Kajtazi","Festival of Design 2023"]];
