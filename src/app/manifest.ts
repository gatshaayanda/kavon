import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Kavon Group | Events & Experiences",
    short_name: "Kavon",
    description: "Event planning, production, hospitality and execution from Kavon Group, Botswana.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f4f1e9",
    theme_color: "#172820",
    orientation: "portrait-primary",
    lang: "en",
    categories: ["business", "events", "lifestyle"],
    prefer_related_applications: false,
    icons: [{ src: "/kavon-mark.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }],
    shortcuts: [
      { name: "Explore services", short_name: "Services", description: "Explore Kavon services", url: "/#services", icons: [{ src: "/kavon-mark.svg", sizes: "any", type: "image/svg+xml" }] },
      { name: "My account", short_name: "Account", description: "Review your Kavon enquiries", url: "/?view=account", icons: [{ src: "/kavon-mark.svg", sizes: "any", type: "image/svg+xml" }] },
      { name: "Owner Briefcase", short_name: "Briefcase", description: "Open the private Kavon workspace", url: "/#admin", icons: [{ src: "/kavon-mark.svg", sizes: "any", type: "image/svg+xml" }] }
    ]
  };
}