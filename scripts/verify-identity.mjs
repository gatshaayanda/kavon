import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ignoredDirs = new Set([".git","node_modules",".next","coverage"]);
const failures = [];
const read = (file) => fs.readFileSync(path.join(root,file),"utf8");
const manifest = JSON.parse(read("public/manifest.webmanifest"));
const appManifest = read("src/app/manifest.ts");
const layout = read("src/app/layout.tsx");
const pwaRegister = read("src/app/pwa-register.tsx");
const sw = read("public/sw.js");
const installCss = read("src/app/install-card.css");
const page = read("src/app/page.tsx");
const packageJson = JSON.parse(read("package.json"));
const packageLock = JSON.parse(read("package-lock.json"));
const firestoreIndexes = JSON.parse(read("firestore.indexes.json"));
const workflow = read(".github/workflows/verify.yml");
const projectGuidance = read("AGENTS.md") + read("DESIGN.md");
const catalogueSeed = read("src/lib/prospec-catalogue.ts");
const workspaceApi = read("src/app/api/admin/workspace/route.ts");

if (packageJson.name !== "kavon-group") failures.push("package: project name is not Kavon");
if (packageLock.name !== "kavon-group" || packageLock.packages?.[""]?.name !== "kavon-group") failures.push("lockfile: package identity does not match Kavon");
if (!workflow.startsWith("name: Verify Kavon")) failures.push("workflow: verification workflow still carries a previous project identity");
if (/prospec/i.test(projectGuidance)) failures.push("project guidance: previous source-business identity remains");
for (const obsolete of ["public/ProspecLogo.png","public/prospec-icon.svg","public/prospec-wordmark.svg","public/icon.svg","docs/PROSPEC-REMAINING-WORK.md","docs/PROSPEC-ROADMAP.md"]) {
  if (fs.existsSync(path.join(root,obsolete))) failures.push(obsolete+": obsolete source identity file remains");
}
if (!firestoreIndexes.indexes?.some(index => index.collectionGroup === "kavonEnquiries")) failures.push("Firestore indexes: Kavon customer enquiry query index missing");
if (firestoreIndexes.indexes?.some(index => index.collectionGroup === "prospecEnquiries")) failures.push("Firestore indexes: previous customer enquiry collection index remains");
if (manifest.name !== "Kavon Group | Events & Experiences") failures.push("manifest: wrong Kavon application name");
if (manifest.short_name !== "Kavon") failures.push("manifest: wrong short name");
if (manifest.theme_color !== "#172820") failures.push("manifest: wrong theme colour");
if (!manifest.icons?.some(icon => icon.src === "/kavonlogo.png" && icon.sizes === "any" && icon.type === "image/png")) failures.push("manifest: Kavon PNG app icon missing");
if (!fs.existsSync(path.join(root,"public/kavonlogo.png"))) failures.push("Kavon logo missing");
if (!appManifest.includes('name: "Kavon Group | Events & Experiences"')) failures.push("app manifest: wrong application name");
if (!layout.includes('applicationName:"Kavon Group"')) failures.push("layout: wrong application name");
if (!layout.includes('title:{default:"Kavon Group | Events & Experiences"')) failures.push("layout: wrong default title");
if (!layout.includes('appleWebApp:{capable:true,title:"Kavon"')) failures.push("layout: Apple web app title missing");
if (!sw.includes('const CACHE_VERSION = "kavon-shell-v3"')) failures.push("service worker: Kavon shell cache namespace missing");
if (!sw.includes('const MEDIA_CACHE = "kavon-media-v1"')) failures.push("service worker: Kavon media cache namespace missing");
if (!sw.includes('"/kavonlogo.png"')) failures.push("service worker: Kavon logo missing from app shell");
if (!sw.includes('"/iphone-install"') || !sw.includes('"/iphone-install.svg"')) failures.push("service worker: iPhone installation guide missing from app shell");
if (!layout.includes("__iteration13InstallPrompt") || !layout.includes("beforeinstallprompt")) failures.push("PWA layout: early native install-prompt capture missing");
if (!layout.includes('<PwaRegister initialEmbedded={embedded} initialAndroid={android}/>{children}')) failures.push("PWA layout: install card must remain mounted before page content");
if (!/\.i13-install-card\s*\{[^}]*position:\s*fixed[^}]*left:\s*16px[^}]*right:\s*16px[^}]*bottom:\s*16px/s.test(installCss)) failures.push("PWA install card: protected bottom-fixed mobile placement changed");
if (!/@media\s*\(min-width:\s*700px\)\s*\{\.i13-install-card\s*\{[^}]*left:\s*auto[^}]*right:\s*18px[^}]*bottom:\s*18px[^}]*width:\s*350px/s.test(installCss)) failures.push("PWA install card: protected bottom-right desktop placement changed");
if (!pwaRegister.includes("void prompt.prompt()") || !pwaRegister.includes("prompt.userChoice") || !pwaRegister.includes("setCanInstall(true)") || !pwaRegister.includes("installPromptRef.current") || !pwaRegister.includes("onClick={install}") || !pwaRegister.includes("if (!prompt)")) failures.push("PWA install: retained browser-owned prompt is not called directly by the explicit Install action");
if (!pwaRegister.includes("(canInstall || canShowManualInstall)") || !pwaRegister.includes("isIosSafari()")) failures.push("PWA install: native prompt / iOS Safari visibility gate changed");
if (!pwaRegister.includes('className={`i13-install-card') || !pwaRegister.includes('className="i13-install-close"') || !pwaRegister.includes("setInstallCardDismissed(true)")) failures.push("PWA install: dismissible branded card missing");
if (!pwaRegister.includes("KAVON GROUP") || pwaRegister.includes("PROSPEC GROUP") || !pwaRegister.includes('src="/kavonlogo.png"')) failures.push("PWA install: Kavon brand mark or copy is incorrect");
if (!pwaRegister.includes("installCardCollapsed") || !pwaRegister.includes("aria-expanded={!installCardCollapsed}")) failures.push("PWA install: accessible collapsible card state missing");
if (!pwaRegister.includes("onClick={dismissInstall}") || !pwaRegister.includes("setInstallCardDismissed(true)")) failures.push("PWA install: cancellable user dismissal missing");
if (pwaRegister.includes("INSTALL_VISIT_THRESHOLD") || pwaRegister.includes("visitCount")) failures.push("PWA install: invitation must not require repeat visits");
if (!pwaRegister.includes("setCanShowManualInstall(!env.standalone && !embedded && isIosSafari())") || pwaRegister.includes("function isChromeBrowser()") || pwaRegister.includes("isChromeBrowser()")) failures.push("PWA install: manual invitation must be iOS Safari only; Chromium requires a retained native event");
if (!pwaRegister.includes("installPromptRef.current = prompt;") || !pwaRegister.includes("setCanInstall(true)") || pwaRegister.indexOf("installPromptRef.current = prompt;") > pwaRegister.indexOf("setCanInstall(true)")) failures.push("PWA install: Chrome card must only become visible after the native event is retained");
if (!installCss.includes(".i13-install-card.is-collapsed")) failures.push("PWA install: collapsed compact presentation styles missing");
if (!page.includes('const STORAGE_KEY = "kavon:service-preview:v1"')) failures.push("application storage namespace not isolated for Kavon");
if (!page.includes("kavonCatalogue") || !page.includes("Quote on request")) failures.push("Kavon catalogue and unpriced enquiry labels missing");
if (!catalogueSeed.includes('KAVON_CATALOGUE_SEED_VERSION = "kavon-events-v1"')) failures.push("catalogue seed: versioned Kavon event catalogue missing");
if ((catalogueSeed.match(/active:true,custom:true/g) || []).length < 15) failures.push("catalogue seed: expected a populated enquiry-led service collection");
if (!workspaceApi.includes("owner && storefront.data()?.catalogueSeedVersion !== KAVON_CATALOGUE_SEED_VERSION")) failures.push("catalogue seed: owner-only one-time Firestore migration missing");
if (!workspaceApi.includes("await storefrontRef.set(seededStorefront)")) failures.push("catalogue seed: Firestore migration does not replace inherited storefront data");
if (!page.includes('fetch("/api/admin/session"')) failures.push("owner login is not server validated");
function walk(dir) {
  for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
    if (ignoredDirs.has(entry.name)) continue;
    const full = path.join(dir,entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(?:ts|tsx|js|mjs|css|json|webmanifest|md|yml|yaml|txt|html|svg)$/i.test(entry.name)) {
      const relative = path.relative(root,full);
      if (relative === "scripts/verify-identity.mjs") continue;
      const content = fs.readFileSync(full,"utf8");
      if (/boemo-joos-food-deals|namane-tyres\.vercel\.app|yusuf-clothing-line\.vercel\.app|BOEMO_REMINDER_CRON_SECRET|boemoMedia|the-plug-pearl\.vercel\.app|plug-icon\.svg|THE_PLUG_PUBLIC_URL/i.test(content)) failures.push(relative+": inherited client identity, credential, storage path or production URL remains");
    }
  }
}
walk(root);
if (failures.length) {
  console.error("Kavon identity verification failed:");
  failures.forEach(item=>console.error(" - "+item));
  process.exit(1);
}
console.log("Kavon identity, project metadata and protected PWA checks passed.");
