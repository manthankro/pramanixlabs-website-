import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { BOOKING_SCOPES, type ExposurePreviewReport } from '../utils/logic';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const ADMIN_EMAIL = 'avinashlonkar48@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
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

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

function createSafeDocId(prefix: string): string {
  const ts = Date.now().toString(36);
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function'
      ? Array.from(crypto.getRandomValues(new Uint8Array(6)))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('')
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${ts}_${rand}`.replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 64);
}

export interface BookingRecordInput {
  name: string;
  email: string;
  company: string;
  scope: string;
  mode: 'trial' | 'demo';
  referenceId: string;
}

export type BookingStatus = 'new' | 'contacted' | 'archived';

export interface StoredBooking {
  id: string;
  name: string;
  email: string;
  company: string;
  scope: string;
  mode: 'trial' | 'demo';
  referenceId: string;
  status: BookingStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface StoredSubscriber {
  id: string;
  email: string;
  source: 'newsletter_bar' | 'footer_cta';
  createdAt?: Timestamp | null;
}

export interface StoredExposureCheck {
  id: string;
  domain: string;
  subdomainsCount: number;
  exposedCount: number;
  cveCount: number;
  createdAt?: Timestamp | null;
}

export async function saveBookingRequest(input: BookingRecordInput): Promise<string> {
  const docId = createSafeDocId('bkg');
  const path = `bookings/${docId}`;
  const safeScope = BOOKING_SCOPES.includes(input.scope as (typeof BOOKING_SCOPES)[number])
    ? input.scope
    : 'Pramanix AI Suite';

  const payload = {
    name: input.name.trim().slice(0, 100),
    email: input.email.trim().toLowerCase().slice(0, 160),
    company: input.company.trim().slice(0, 120),
    scope: safeScope,
    mode: input.mode,
    referenceId: input.referenceId,
    status: 'new' as const,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'bookings', docId), payload);
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveNewsletterSubscriber(
  email: string,
  source: 'newsletter_bar' | 'footer_cta' = 'newsletter_bar'
): Promise<string> {
  const docId = createSafeDocId('sub');
  const path = `newsletterSubscribers/${docId}`;

  const payload = {
    email: email.trim().toLowerCase().slice(0, 160),
    source,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'newsletterSubscribers', docId), payload);
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveExposureCheckLog(report: ExposurePreviewReport): Promise<string> {
  const docId = createSafeDocId('exp');
  const path = `exposureChecks/${docId}`;

  const clampInt = (n: number, max: number) => Math.max(0, Math.min(max, Math.round(n)));

  const payload = {
    domain: report.domain.trim().toLowerCase().slice(0, 253),
    subdomainsCount: clampInt(report.subdomainsDiscovered, 500),
    exposedCount: clampInt(report.exposedServices, 100),
    cveCount: clampInt(report.potentialCves, 100),
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'exposureChecks', docId), payload);
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAdminInbox(): Promise<{
  bookings: StoredBooking[];
  subscribers: StoredSubscriber[];
  exposureChecks: StoredExposureCheck[];
}> {
  if (!auth.currentUser) {
    return { bookings: [], subscribers: [], exposureChecks: [] };
  }

  const [bookingsSnap, subsSnap, expSnap] = await Promise.all([
    getDocs(query(collection(db, 'bookings'), orderBy('createdAt', 'desc'), limit(50))).catch(
      (err) => handleFirestoreError(err, OperationType.LIST, 'bookings')
    ),
    getDocs(
      query(collection(db, 'newsletterSubscribers'), orderBy('createdAt', 'desc'), limit(50))
    ).catch((err) => handleFirestoreError(err, OperationType.LIST, 'newsletterSubscribers')),
    getDocs(
      query(collection(db, 'exposureChecks'), orderBy('createdAt', 'desc'), limit(50))
    ).catch((err) => handleFirestoreError(err, OperationType.LIST, 'exposureChecks')),
  ]);

  return {
    bookings: bookingsSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StoredBooking, 'id'>),
    })),
    subscribers: subsSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StoredSubscriber, 'id'>),
    })),
    exposureChecks: expSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StoredExposureCheck, 'id'>),
    })),
  };
}

export async function updateBookingStatus(docId: string, status: BookingStatus): Promise<void> {
  const path = `bookings/${docId}`;
  try {
    await updateDoc(doc(db, 'bookings', docId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInboxRecord(
  collectionName: 'bookings' | 'newsletterSubscribers' | 'exposureChecks',
  docId: string
): Promise<void> {
  const path = `${collectionName}/${docId}`;
  try {
    await deleteDoc(doc(db, collectionName, docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
