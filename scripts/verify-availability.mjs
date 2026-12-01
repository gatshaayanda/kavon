import fs from "node:fs";

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");
const page = read("../src/app/page.tsx");
const account = read("../src/app/AccountWorkspace.tsx");
const css = read("../src/app/kavon-store.css");
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

check(page.includes('className={"kavon-availability is-"+(data.availability||"available")}'), "Kavon Store must expose its live availability state");
check(account.includes('style={{ "--availability-color": availabilityColor }'), "Kavon Account must expose its live availability colour");
check(css.includes(".kavon-availability:before"), "Kavon Store availability indicator styles are missing");
check(css.includes(".kavon-availability.is-available:before"), "available state needs a distinct status indicator");
check(css.includes(".kavon-availability.is-limited:before"), "limited state needs a distinct status indicator");
check(css.includes(".kavon-availability.is-unavailable:before"), "unavailable state needs a distinct status indicator");
check(css.includes("var(--availability-color)") && css.includes(".sd-account-compact .sd-availability"), "Kavon Account must use its live availability colour");
if (failures.length) {
  console.error("Kavon availability verification failed:");
  failures.forEach(item => console.error(" - " + item));
  process.exit(1);
}
console.log("Kavon Store and customer Account availability checks passed.");
