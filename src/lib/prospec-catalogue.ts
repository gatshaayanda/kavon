export type KavonCatalogueItem = { id:string; name:string; industry:string; price:number; description:string; media:string; mediaType:"image"|"video"; active:boolean; custom?:boolean };

export const kavonCatalogue: KavonCatalogueItem[] = [
  {id:"event-planning",name:"Event planning & coordination",industry:"Planning & coordination",price:0,description:"From the first idea and event brief to schedules, suppliers and on-the-day coordination. We keep every moving part working together.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-production",name:"Stage, sound & lighting production",industry:"Event production",price:0,description:"Production planning and coordination for staging, sound, lighting and the technical details that bring an event to life.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-decor",name:"Décor & event styling",industry:"Décor & styling",price:0,description:"A considered look and feel for your occasion, with décor, styling and visual details shaped around your brief.",media:"",mediaType:"image",active:true,custom:true},
  {id:"vip-hospitality",name:"VIP hospitality",industry:"Guest experience",price:0,description:"Thoughtful guest care, VIP hosting and hospitality coordination from arrival through to departure.",media:"",mediaType:"image",active:true,custom:true},
  {id:"executive-holding",name:"Executive holding rooms",industry:"Guest experience",price:0,description:"Private, prepared spaces and coordinated support for executives, speakers, artists and special guests.",media:"",mediaType:"image",active:true,custom:true},
  {id:"guest-transfers",name:"Guest transfers",industry:"Guest logistics",price:0,description:"Guest movement and transfer coordination designed around event schedules, arrival points and departure plans.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-logistics",name:"Event logistics & execution",industry:"Event operations",price:0,description:"Practical event logistics, supplier coordination, setup schedules and on-site execution to keep the day moving.",media:"",mediaType:"image",active:true,custom:true},
  {id:"mobile-bars",name:"Mobile bars & beverage service",industry:"Hospitality",price:0,description:"Mobile bar concepts and beverage service coordination for private and corporate occasions.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-concept",name:"Event concepts & experiences",industry:"Creative direction",price:0,description:"Develop the concept, atmosphere and guest journey behind an event that feels considered from beginning to end.",media:"",mediaType:"image",active:true,custom:true}
];

export const kavonCategories = [
  {name:"Planning & coordination",subtitle:"Planning & coordination",publicLabel:"Planning",detail:"Event planning, coordination and schedules.",icon:"calendar",marker:"01"},
  {name:"Event production",subtitle:"Stage, sound & lighting",publicLabel:"Production",detail:"Production planning and technical coordination.",icon:"lightbulb",marker:"02"},
  {name:"Décor & styling",subtitle:"Décor & styling",publicLabel:"Styling",detail:"Décor, styling and visual atmosphere.",icon:"sparkles",marker:"03"},
  {name:"Guest experience",subtitle:"VIP & executive hospitality",publicLabel:"VIP & hospitality",detail:"VIP hospitality and executive holding rooms.",icon:"users",marker:"04"},
  {name:"Guest logistics",subtitle:"Transfers & movement",publicLabel:"Guest logistics",detail:"Guest transfers and movement coordination.",icon:"car",marker:"05"},
  {name:"Event operations",subtitle:"Logistics & execution",publicLabel:"Operations",detail:"Event logistics and on-site execution.",icon:"clipboard-check",marker:"06"},
  {name:"Hospitality",subtitle:"Mobile bars",publicLabel:"Mobile bars",detail:"Mobile bar concepts and beverage service.",icon:"glass-water",marker:"07"},
  {name:"Creative direction",subtitle:"Concepts & experiences",publicLabel:"Creative direction",detail:"Event concepts and experience design.",icon:"wand-sparkles",marker:"08"}
] as const;

// Compatibility exports keep the inherited editor's data contract stable while
// the public catalogue is now a single Kavon service collection.
export const prospecCatalogue = kavonCatalogue;
export const prospecDivisions = kavonCategories;
