import "server-only";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

let kavonAdminApp: App | undefined;

function getAppInstance() {
  if (kavonAdminApp) return kavonAdminApp;
  const existing = getApps().find(item => item.name === "kavon-admin");
  if (existing) { kavonAdminApp = existing; return existing; }
  const raw = process.env.FIREBASE_ADMIN_KEY;
  if (!raw) throw new Error("FIREBASE_ADMIN_KEY is not configured.");
  const parsed = JSON.parse(raw) as { project_id?: string; client_email?: string; private_key?: string };
  if (!parsed.project_id || !parsed.client_email || !parsed.private_key) {
    throw new Error("FIREBASE_ADMIN_KEY must contain project_id, client_email and private_key.");
  }
  if (parsed.project_id !== "kavon-c8233") throw new Error("Firebase Admin credential project does not match the configured Kavon project.");
  kavonAdminApp = initializeApp({
    credential: cert({ projectId: parsed.project_id, clientEmail: parsed.client_email, privateKey: parsed.private_key.replace(/\\n/g, "\n") }),
    projectId: "kavon-c8233",
  }, "kavon-admin");
  return kavonAdminApp;
}

export function getKavonAdminAuth() { return getAuth(getAppInstance()); }
export function getKavonAdminDb() { return getFirestore(getAppInstance()); }
