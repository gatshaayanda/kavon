export type KavonCatalogueItem = { id:string; name:string; industry:string; price:number; description:string; media:string; mediaType:"image"|"video"; active:boolean; custom?:boolean };

// Versioned production seed. All launch services are enquiry-led until Kavon
// confirms scope and quotes; no invented public prices are displayed.
export const KAVON_CATALOGUE_SEED_VERSION = "kavon-events-v1";

export const kavonCatalogue: KavonCatalogueItem[] = [
  {id:"event-planning",name:"Event planning & coordination",industry:"Planning & coordination",price:0,description:"From the first conversation and event brief to schedules, suppliers, budgets and on-the-day coordination. We bring the moving parts together around your occasion.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-management",name:"Event management",industry:"Planning & coordination",price:0,description:"Practical management before and during the event, with clear responsibilities, a working schedule and a coordinated delivery team.",media:"",mediaType:"image",active:true,custom:true},
  {id:"programme-coordination",name:"Programme & run-of-show coordination",industry:"Planning & coordination",price:0,description:"A structured programme, cue sequence and timing plan for speakers, performers, suppliers and the event team.",media:"",mediaType:"image",active:true,custom:true},
  {id:"stage-hire",name:"Stage hire & setup",industry:"Event production",price:0,description:"Stage options and setup planned around venue dimensions, audience layout, access, transport and event duration.",media:"",mediaType:"image",active:true,custom:true},
  {id:"sound-system",name:"Sound system & audio support",industry:"Event production",price:0,description:"Sound equipment and technical support scoped to the venue, audience size, programme and operator requirements.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-lighting",name:"Event lighting",industry:"Event production",price:0,description:"Indoor and outdoor lighting requirements planned around the venue, stage, atmosphere, coverage and technical setup.",media:"",mediaType:"image",active:true,custom:true},
  {id:"av-presentation",name:"Audio-visual & presentation support",industry:"Event production",price:0,description:"Presentation screens, microphones and supporting AV coordination for meetings, launches, conferences and live programmes.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-decor",name:"Décor & event styling",industry:"Décor & styling",price:0,description:"A considered look and feel shaped around your theme, venue, guest count and the details that make the occasion feel complete.",media:"",mediaType:"image",active:true,custom:true},
  {id:"floral-tablescape",name:"Floral, table & venue styling",industry:"Décor & styling",price:0,description:"Styling details for tables, focal points and event spaces, scoped to the selected look, venue and scale.",media:"",mediaType:"image",active:true,custom:true},
  {id:"vip-hospitality",name:"VIP hospitality & guest care",industry:"Guest experience",price:0,description:"Thoughtful guest care, VIP hosting and arrival-to-departure coordination for invited guests, speakers and special attendees.",media:"",mediaType:"image",active:true,custom:true},
  {id:"executive-holding",name:"Executive & artist holding rooms",industry:"Guest experience",price:0,description:"Prepared private spaces and coordinated support for executives, speakers, artists and other special guests.",media:"",mediaType:"image",active:true,custom:true},
  {id:"guest-transfers",name:"Guest transfers & transport coordination",industry:"Guest logistics",price:0,description:"Guest movement planned around arrival points, venue locations, event schedules and departure requirements.",media:"",mediaType:"image",active:true,custom:true},
  {id:"guest-registration",name:"Guest registration & ushering",industry:"Guest logistics",price:0,description:"Guest-list handling, registration points and ushering arrangements to help arrivals and movement run smoothly.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-logistics",name:"Event logistics & on-site execution",industry:"Event operations",price:0,description:"Setup schedules, site coordination, supplier movements and practical on-the-day execution across the event.",media:"",mediaType:"image",active:true,custom:true},
  {id:"supplier-venue",name:"Supplier & venue coordination",industry:"Event operations",price:0,description:"Coordination of agreed suppliers, venue requirements, access windows and delivery timings within the event plan.",media:"",mediaType:"image",active:true,custom:true},
  {id:"mobile-bars",name:"Mobile bars & beverage service",industry:"Hospitality",price:0,description:"Mobile bar concepts and beverage service planning for private and corporate occasions. Menu, staffing and service scope confirmed by quotation.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-concept",name:"Event concepts & creative direction",industry:"Creative direction",price:0,description:"Develop the concept, atmosphere and guest journey behind an event that feels considered from the first impression to the final detail.",media:"",mediaType:"image",active:true,custom:true},
  {id:"brand-activations",name:"Brand activations & launches",industry:"Creative direction",price:0,description:"Experience planning and event delivery for product launches, brand activations and audience-facing occasions.",media:"",mediaType:"image",active:true,custom:true}
];

export const kavonCategories = [
  {name:"Planning & coordination",subtitle:"Planning & coordination",publicLabel:"Planning",detail:"Event planning, management and programme coordination.",icon:"calendar",marker:"01"},
  {name:"Event production",subtitle:"Stage, sound & lighting",publicLabel:"Production",detail:"Stage, sound, lighting and AV coordination.",icon:"lightbulb",marker:"02"},
  {name:"Décor & styling",subtitle:"Décor & styling",publicLabel:"Styling",detail:"Décor, tablescapes and visual atmosphere.",icon:"sparkles",marker:"03"},
  {name:"Guest experience",subtitle:"VIP & executive hospitality",publicLabel:"VIP & hospitality",detail:"VIP hosting, guest care and holding rooms.",icon:"users",marker:"04"},
  {name:"Guest logistics",subtitle:"Transfers & guest arrival",publicLabel:"Guest logistics",detail:"Guest transfers, registration and ushering.",icon:"car",marker:"05"},
  {name:"Event operations",subtitle:"Logistics & execution",publicLabel:"Operations",detail:"On-site delivery, suppliers and venue coordination.",icon:"clipboard-check",marker:"06"},
  {name:"Hospitality",subtitle:"Mobile bars & beverage service",publicLabel:"Hospitality",detail:"Mobile bar concepts and beverage service.",icon:"glass-water",marker:"07"},
  {name:"Creative direction",subtitle:"Concepts, launches & activations",publicLabel:"Creative",detail:"Event concepts, creative direction and brand activations.",icon:"wand-sparkles",marker:"08"}
] as const;

// Compatibility exports keep the inherited editor's data contract stable while
// the public catalogue is now a single Kavon service collection.
export const prospecCatalogue = kavonCatalogue;
export const prospecDivisions = kavonCategories;
