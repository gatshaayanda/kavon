export type KavonCatalogueItem = { id:string; name:string; industry:string; price:number; description:string; media:string; mediaType:"image"|"video"; active:boolean; custom?:boolean };

// Faithful transfer of KAVON GROUP's seven approved starter listings from
// THE WORKS. Positive values are indicative starting prices, not fixed quotes.
export const KAVON_CATALOGUE_SEED_VERSION = "kavon-works-v1";

export const kavonCatalogue: KavonCatalogueItem[] = [
  {id:"event-planning",name:"Event planning & coordination",industry:"Events & experiences",price:2500,description:"Planning and coordination from concept through event day. Guest count, complexity and deliverables determine the final quote.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-management",name:"Event management",industry:"Events & experiences",price:3500,description:"On-the-ground event management and coordination. Duration, team size and scope confirmed in the quote.",media:"",mediaType:"image",active:true,custom:true},
  {id:"stage-hire",name:"Stage hire",industry:"Technical production",price:1500,description:"Stage hire based on dimensions, configuration, access, transport and event duration.",media:"",mediaType:"image",active:true,custom:true},
  {id:"sound-system",name:"Sound system hire",industry:"Technical production",price:2300,description:"Sound system package. Audience size, venue, equipment specification, operator and duration affect the final price.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-lighting",name:"Event lighting",industry:"Technical production",price:1500,description:"Indoor or outdoor lighting packages. Venue, coverage, effects and operator requirements confirmed in the quote.",media:"",mediaType:"image",active:true,custom:true},
  {id:"event-decor",name:"Décor & styling",industry:"Events & experiences",price:0,description:"Event styling and décor tailored to the theme, venue and guest count.",media:"",mediaType:"image",active:true,custom:true},
  {id:"vip-hospitality",name:"VIP hospitality & guest logistics",industry:"Hospitality & logistics",price:0,description:"Guest coordination, VIP hosting and logistics support for events and activations.",media:"",mediaType:"image",active:true,custom:true}
];

export const kavonCategories = [
  {name:"Events & experiences",subtitle:"Planning, management & styling",publicLabel:"Events",detail:"Event planning, management, décor and styling.",icon:"calendar",marker:"01"},
  {name:"Technical production",subtitle:"Stage, sound & lighting",publicLabel:"Production",detail:"Stage hire, sound systems and event lighting.",icon:"lightbulb",marker:"02"},
  {name:"Hospitality & logistics",subtitle:"VIP hospitality & guest logistics",publicLabel:"Hospitality",detail:"VIP guest care and event logistics.",icon:"users",marker:"03"}
] as const;
