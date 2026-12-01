import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { 
  getFirestore, 
  doc, 
  getDocFromServer, 
  Firestore,
  getDocs,
  collection,
  setDoc,
  onSnapshot
} from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";
import { getStorage, FirebaseStorage } from "firebase/storage";
import { getAnalytics, isSupported, Analytics } from "firebase/analytics";
import rawConfig from "../../firebase-applet-config.json";

export const firebaseConfig = {
  apiKey: rawConfig.apiKey || "AIzaSyCm1EUlxSpq6doLX6BeYS6g2WoIs3_fots",
  authDomain: rawConfig.authDomain || "frutigo3.firebaseapp.com",
  projectId: rawConfig.projectId || "frutigo3",
  storageBucket: rawConfig.storageBucket || "frutigo3.firebasestorage.app",
  messagingSenderId: rawConfig.messagingSenderId || "239107098556",
  appId: rawConfig.appId || "1:239107098556:web:b6d80dd4c5f8c953200db9",
  measurementId: rawConfig.measurementId || "G-N6T3QQFYPD",
  firestoreDatabaseId: rawConfig.firestoreDatabaseId || "ai-studio-frutigolegal-e24f3e6d-e4ee-4427-b37c-c816732f16a6"
};

// Initialize Firebase App singleton
export const app: FirebaseApp = getApps().length === 0 
  ? initializeApp(firebaseConfig) 
  : getApp();

// Initialize Firestore
const customDbId = firebaseConfig.firestoreDatabaseId;
export const db: Firestore = (customDbId && customDbId !== "(default)")
  ? getFirestore(app, customDbId)
  : getFirestore(app);

export const defaultDb: Firestore = getFirestore(app);

// Initialize Firebase Auth
export const auth: Auth = getAuth(app);

// Initialize Firebase Storage
export const storage: FirebaseStorage = getStorage(app);

// Initialize Firebase Analytics safely (browser only)
export let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
      (window as any)._firebaseAnalytics = analytics;
    }
  }).catch(() => {});
}

// Error handling types and helpers as specified by Firebase Skill
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Validate Connection to Firestore on boot
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("Please check your Firebase configuration.");
    }
    return false;
  }
}

if (typeof window !== "undefined") {
  testConnection().catch(() => {});
}

export default app;
