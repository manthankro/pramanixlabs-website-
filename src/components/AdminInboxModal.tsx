import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { LogOut, RefreshCw, ShieldCheck, Trash2, X } from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  deleteInboxRecord,
  fetchAdminInbox,
  googleProvider,
  updateBookingStatus,
  type BookingStatus,
  type StoredBooking,
  type StoredExposureCheck,
  type StoredSubscriber,
} from '../lib/firebase';

interface AdminInboxModalProps {
  open: boolean;
  onClose: () => void;
}

type InboxTab = 'bookings' | 'subscribers' | 'previews';

function formatTimestamp(ts?: { toDate?: () => Date } | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  return ts.toDate().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AdminInboxModal({ open, onClose }: AdminInboxModalProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState<InboxTab>('bookings');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookings, setBookings] = useState<StoredBooking[]>([]);
  const [subscribers, setSubscribers] = useState<StoredSubscriber[]>([]);
  const [previews, setPreviews] = useState<StoredExposureCheck[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const isAuthorized = Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAdminInbox();
      setBookings(data.bookings);
      setSubscribers(data.subscribers);
      setPreviews(data.exposureChecks);
    } catch {
      setError('Unable to load submissions. Ensure you are signed in with the authorized admin account.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && authReady && isAuthorized) {
      void loadData();
    }
  }, [open, authReady, isAuthorized]);

  if (!open) return null;

  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setError('Sign-in was cancelled or blocked. Please try again.');
    }
  };

  const handleStatusChange = async (id: string, nextStatus: BookingStatus) => {
    setError(null);
    try {
      await updateBookingStatus(id, nextStatus);
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: nextStatus } : b)));
    } catch {
      setError('Could not update booking status. Archived records are locked.');
    }
  };

  const handleDelete = async (
    collectionName: 'bookings' | 'newsletterSubscribers' | 'exposureChecks',
    id: string
  ) => {
    setError(null);
    try {
      await deleteInboxRecord(collectionName, id);
      if (collectionName === 'bookings') {
        setBookings((prev) => prev.filter((item) => item.id !== id));
      } else if (collectionName === 'newsletterSubscribers') {
        setSubscribers((prev) => prev.filter((item) => item.id !== id));
      } else {
        setPreviews((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      setError('Failed to delete record. Please refresh and try again.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Submissions Inbox"
        className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-obsidian-border bg-obsidian-card p-6 text-white sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-obsidian-border pb-4">
          <div>
            <p className="font-mono text-xs text-cyan-glow">Admin console</p>
            <h2 className="mt-1 font-display text-2xl font-medium tracking-tight text-white">
              Submissions Inbox
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={() => void signOut(auth)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-obsidian-border px-3.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-glow/50 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inbox"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-obsidian-border text-slate-400 transition-colors hover:border-cyan-glow hover:text-cyan-glow"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!authReady ? (
          <div className="py-12 text-center font-mono text-xs text-slate-muted">
            Checking session…
          </div>
        ) : !user ? (
          <div className="flex flex-col items-center justify-center gap-5 py-12 text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-cyan-glow/40 bg-obsidian text-cyan-glow">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="max-w-md space-y-2">
              <h3 className="font-display text-xl font-medium text-white">
                Administrator access required
              </h3>
              <p className="text-sm text-slate-400">
                Sign in with your verified Google workspace account to review saved bookings,
                newsletter subscribers, and KavachScan preview logs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleGoogleSignIn()}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-cyan-glow px-6 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-ice"
            >
              Sign in with Google
            </button>
          </div>
        ) : !isAuthorized ? (
          <div className="rounded-lg border border-coral-reticle/40 bg-obsidian p-6 text-center">
            <p className="text-sm font-medium text-white">
              Signed in as <span className="font-mono text-cyan-glow">{user.email}</span>
            </p>
            <p className="mt-2 text-xs text-slate-400">
              This account does not have administrator permission to read private submissions.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Submission categories"
                className="inline-flex flex-wrap gap-1 rounded-full border border-obsidian-border bg-obsidian p-1"
              >
                {(
                  [
                    { id: 'bookings', label: `Bookings (${bookings.length})` },
                    { id: 'subscribers', label: `Subscribers (${subscribers.length})` },
                    { id: 'previews', label: `Previews (${previews.length})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[36px] cursor-pointer rounded-full px-4 font-mono text-xs font-semibold transition-colors ${
                      activeTab === tab.id
                        ? 'bg-cyan-glow text-obsidian'
                        : 'text-slate-muted hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => void loadData()}
                disabled={loading}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-full border border-obsidian-border px-4 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-glow/60 hover:text-cyan-glow disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

            {error && (
              <div className="rounded-lg border border-coral-reticle/40 bg-coral-reticle/10 px-4 py-3 text-xs text-coral-reticle">
                {error}
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="divide-y divide-obsidian-border overflow-hidden rounded-lg border border-obsidian-border bg-obsidian">
                {bookings.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-muted">
                    No booking requests saved yet.
                  </p>
                ) : (
                  bookings.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-white">{item.name}</span>
                          <span className="font-mono text-xs text-cyan-glow">
                            {item.referenceId}
                          </span>
                          <span className="font-mono text-[11px] uppercase text-slate-400">
                            {item.mode} · {item.scope}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300">
                          {item.company} · <span className="text-slate-400">{item.email}</span> ·{' '}
                          <span className="text-slate-500">{formatTimestamp(item.createdAt)}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for ${item.referenceId}`}
                          value={item.status}
                          disabled={item.status === 'archived'}
                          onChange={(e) =>
                            void handleStatusChange(item.id, e.target.value as BookingStatus)
                          }
                          className="rounded-full border border-obsidian-border bg-obsidian-card px-3 py-1.5 font-mono text-xs text-white focus:border-cyan-glow focus:outline-none disabled:opacity-60"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void handleDelete('bookings', item.id)}
                          aria-label={`Delete ${item.referenceId}`}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-obsidian-border text-slate-400 transition-colors hover:border-coral-reticle hover:text-coral-reticle"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'subscribers' && (
              <div className="divide-y divide-obsidian-border overflow-hidden rounded-lg border border-obsidian-border bg-obsidian">
                {subscribers.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-muted">
                    No newsletter subscribers saved yet.
                  </p>
                ) : (
                  subscribers.map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <p className="font-mono text-sm text-white">{sub.email}</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {sub.source} · {formatTimestamp(sub.createdAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDelete('newsletterSubscribers', sub.id)}
                        aria-label={`Delete ${sub.email}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-obsidian-border text-slate-400 transition-colors hover:border-coral-reticle hover:text-coral-reticle"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'previews' && (
              <div className="divide-y divide-obsidian-border overflow-hidden rounded-lg border border-obsidian-border bg-obsidian">
                {previews.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-muted">
                    No KavachScan preview checks logged yet.
                  </p>
                ) : (
                  previews.map((log) => (
                    <div key={log.id} className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <p className="font-mono text-sm text-cyan-glow">{log.domain}</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {log.subdomainsCount} subdomains · {log.exposedCount} exposed ·{' '}
                          {log.cveCount} candidate CVEs · {formatTimestamp(log.createdAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDelete('exposureChecks', log.id)}
                        aria-label={`Delete ${log.domain}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-obsidian-border text-slate-400 transition-colors hover:border-coral-reticle hover:text-coral-reticle"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
