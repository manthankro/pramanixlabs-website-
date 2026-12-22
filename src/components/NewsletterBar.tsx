import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { saveNewsletterSubscriber } from '../lib/firebase';
import { validateNewsletterEmail } from '../utils/logic';

export function NewsletterBar() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = validateNewsletterEmail(email);
    if (!res.valid) {
      setError(res.error ?? 'Invalid email address.');
      return;
    }
    setError(null);
    setSaving(true);
    try {
      await saveNewsletterSubscriber(email, 'newsletter_bar');
      setSubscribed(true);
    } catch {
      setError('Could not save your subscription right now. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      aria-label="Early access updates"
      data-nav-theme="dark"
      className="border-b border-obsidian-border/70 bg-obsidian py-10"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-14 xl:px-20">
        <div>
          <p className="font-display text-lg font-medium text-white">
            PramanixLabs releases &amp; early access
          </p>
          <p className="mt-1 text-xs text-slate-muted">
            Product changelogs across Pramanix AI, KavachScan, Restovra, and SECOND-LIFE-ID.
          </p>
        </div>

        <div className="w-full max-w-md">
          {subscribed ? (
            <div className="flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-cyan-glow/50 bg-obsidian-soft px-6 text-sm font-medium text-cyan-glow">
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Saved — subscribed with {email}</span>
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmit(e)} noValidate>
              <div className="flex items-center rounded-full border border-obsidian-border bg-obsidian-soft p-1.5 transition-colors focus-within:border-cyan-glow">
                <label htmlFor="newsletter-email" className="sr-only">
                  Enter your e-mail
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  disabled={saving}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your e-mail"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-slate-muted/70 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-cyan-glow/40 bg-obsidian px-5 py-2 text-xs font-semibold text-cyan-glow transition-colors hover:bg-cyan-glow hover:text-obsidian disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <>
                      <span>Join</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
              {error && <p className="mt-2 pl-4 text-xs text-coral-reticle">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
