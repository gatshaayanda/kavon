import type {Metadata,Viewport} from "next";
import {headers} from "next/headers";
import {Analytics} from "@vercel/analytics/next";
import {SpeedInsights} from "@vercel/speed-insights/next";
import PwaRegister from "@/app/pwa-register";
import Script from "next/script";
import "./globals.css"; import "./pwa.css"; import "./install-card.css"; import "./kavon-store.css";
const siteUrl=process.env.NEXT_PUBLIC_BASE_URL;
const EMBEDDED_BROWSER_PATTERN=/WhatsApp|Instagram|FBAN|FBAV|Messenger|Line[/]|Twitter|TikTok|Snapchat/i;
export const metadata:Metadata={metadataBase:siteUrl?new URL(siteUrl):undefined,title:{default:"Kavon Group | Events & Experiences",template:"%s | Kavon Group"},description:"Kavon Group plans, produces and coordinates events and guest experiences in Botswana.",applicationName:"Kavon Group",keywords:["Kavon Group","events","event planning","event production","guest hospitality","event logistics","Botswana"],openGraph:{type:"website",siteName:"Kavon Group",title:"Kavon Group | Events & Experiences",description:"We envision. We create. We execute."},twitter:{card:"summary",title:"Kavon Group | Events & Experiences",description:"Event planning, production, hospitality and execution in Botswana."},icons:{icon:[{url:"/kavon-mark.svg",type:"image/svg+xml"}],apple:{url:"/kavon-mark.svg"}},manifest:"/manifest.webmanifest",appleWebApp:{capable:true,title:"Kavon",statusBarStyle:"black-translucent"}};
export const viewport:Viewport={themeColor:"#172820",colorScheme:"light"};
export default async function RootLayout({children}:{children:React.ReactNode}){
 const requestHeaders=await headers();
 const userAgent=requestHeaders.get("user-agent")||"";
 const requestedWith=requestHeaders.get("x-requested-with")||"";
 // A social referrer does not prove this browser is embedded: Chrome opened from WhatsApp
 // must not be trapped in the in-app-browser install gate.
 const embedded=EMBEDDED_BROWSER_PATTERN.test(userAgent)
   || (/Android/i.test(userAgent)&&/\bwv\b/i.test(userAgent))
   || /^(com\.whatsapp|com\.instagram\.android|com\.facebook\.katana|com\.facebook\.lite|com\.facebook\.orca)$/i.test(requestedWith);
 const android=/Android/i.test(userAgent);
 return <html lang="en"><body style={embedded?{overflow:"hidden"}:undefined}><Script id="iteration13-early-install-capture" strategy="beforeInteractive">{`
(function () {
  window.addEventListener("beforeinstallprompt", function (event) {
    var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    if (standalone || window.__iteration13PwaListenerReady === true) return;
    event.preventDefault();
    window.__iteration13InstallPrompt = event;
  });
})();
`}</Script><PwaRegister initialEmbedded={embedded} initialAndroid={android}/>{children}<Analytics/><SpeedInsights/></body></html>
}
