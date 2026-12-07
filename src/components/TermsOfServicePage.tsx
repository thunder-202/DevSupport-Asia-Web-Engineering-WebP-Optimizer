import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Link2, FileText } from 'lucide-react';

interface TermsOfServicePageProps {
  onNavigateHome: (hash?: string) => void;
}

const PAYMENT_SHARE_URL = 'https://www.devsupport.asia/#terms-payment';

export default function TermsOfServicePage({ onNavigateHome }: TermsOfServicePageProps) {
  const [copiedPaymentLink, setCopiedPaymentLink] = useState(false);

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace(/^#/, '').toLowerCase();
      if (!hash || hash === 'terms') {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const targetId = hash === 'terms-payment' ? 'payment' : hash;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const timer = window.setTimeout(() => {
      requestAnimationFrame(scrollToHash);
    }, 60);

    window.addEventListener('hashchange', scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  const handleCopyPaymentLink = () => {
    const showCopied = () => {
      setCopiedPaymentLink(true);
      window.setTimeout(() => setCopiedPaymentLink(false), 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PAYMENT_SHARE_URL).then(showCopied).catch(() => {
        fallbackCopy();
      });
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = PAYMENT_SHARE_URL;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showCopied();
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            <span>Back to Home</span>
          </a>

          <div className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-10 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-gold)] text-xs font-semibold">
              <FileText className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              <span>DevSupport Asia</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
              Terms of Service
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              <a
                href="#terms-payment"
                onClick={(e) => {
                  e.preventDefault();
                  window.history.replaceState({}, '', '/#terms-payment');
                  document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-[var(--text-gold)] hover:text-[var(--text-primary)] font-medium transition-colors hover:underline"
              >
                Jump to Section 3: Payment Terms
              </a>
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* 1. About Us */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              1. About Us
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              DevSupport Asia provides custom web development, UI/UX design, WebGL/Three.js interactivity, performance optimization, and managed web infrastructure services.
            </p>
          </article>

          {/* 2. Starting a Project */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              2. Starting a Project
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              A project opens only after you confirm the initial mockup or project architecture in writing (email or WhatsApp). Confirmation is what triggers the payment and scheduling rules below.
            </p>
          </article>

          {/* 3. Payment Terms */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-gold)] shadow-[var(--card-shadow)] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                id="payment"
                className="scroll-mt-24 text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]"
              >
                3. Payment Terms
              </h2>
              <button
                type="button"
                onClick={handleCopyPaymentLink}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[var(--bg-subtle)] hover:bg-[var(--bg-subtle-hover)] border border-[var(--border-subtle)] hover:border-[var(--border-gold)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                aria-label="Copy link to Payment Terms"
              >
                {copiedPaymentLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--text-emerald)]" />
                    <span className="text-[var(--text-emerald)] font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>3.1 Advance payment — A 50% advance is required after mockup confirmation and before development begins.</p>
              <p>3.2 When a payment counts as paid — A payment is received only when funds have cleared and been credited to our Payoneer account. Processing notifications are not confirmation.</p>
              <p>3.3 Work starts after clearing — Development and scheduling begin only after the advance clears. If it has not cleared within 7 days of confirmation, the project slot may be released.</p>
              <p>3.4 Final balance — The remaining 50% is due upon final approval and before live transfer.</p>
              <p>3.5 Late final balance — If the balance is overdue more than 7 days after approval, delivery may be suspended and files retained until payment clears.</p>
            </div>
          </article>

          {/* 4. Refund Policy */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3.5">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              4. Refund Policy
            </h2>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>4.1 Cancellation &amp; 30-Minute Refund Window: Once the client confirms project initiation and submits the advance payment, a strict 30-minute cancellation window begins. If cancelled within 30 minutes of project start, the advance payment is refunded minus any third-party transaction or processing fees actually incurred. Once 30 minutes have elapsed and active development is underway, the advance payment becomes 100% non-refundable.</p>
              <p>4.2 After ownership transfer, all payments are non-refundable.</p>
              <p>4.3 If DevSupport Asia cannot deliver agreed scope for reasons within its control, undelivered work is refunded in proportion to work completed.</p>
            </div>
          </article>

          {/* 5. Delivery & Handover */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3.5">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              5. Delivery &amp; Handover
            </h2>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>5.1 Ownership transfer — Ownership of code, assets, and files transfers only after the final balance clears.</p>
              <p>5.2 12-hour deployment — The deployment window starts when the final balance clears and you give written greenlight. Within it we transfer ownership, configure hosting, and deploy the live site.</p>
              <p>5.3 Pauses — The window pauses for circumstances outside our control, including third-party hosting or registrar failures and client-side delays.</p>
            </div>
          </article>

          {/* 6. Emergency Support */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3.5">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              6. Emergency Support
            </h2>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>6.1 6-hour restoration — The restoration window starts when you report an outage via our official support channel. Within it we intervene and work to restore the site.</p>
              <p>6.2 Pauses — The same pause conditions as 5.3 apply.</p>
              <p>6.3 Eligibility — Time commitments apply to projects on an active Managed Hosting &amp; Support subscription.</p>
            </div>
          </article>

          {/* 7. Hosting & Maintenance */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3.5">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              7. Hosting &amp; Maintenance
            </h2>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>7.1 Single package — Development and Managed Hosting &amp; Support are a single, non-severable package.</p>
              <p>7.2 Monthly fee — The recurring monthly fee must be maintained to keep the site hosted, secured, monitored, and maintained.</p>
              <p>7.3 Suspension — If the monthly fee is delinquent, hosting and security cannot continue; the instance may be suspended or taken offline by the following cycle.</p>
            </div>
          </article>

          {/* 8. Privacy & Data */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3.5">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              8. Privacy &amp; Data
            </h2>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>8.1 What we collect — Contact details, billing and payment references, technical project assets, and communication logs.</p>
              <p>8.2 Why we collect it — To communicate about projects, invoice and confirm payments, build/deploy/maintain projects, and provide support and resolve disputes.</p>
              <p>8.3 Project Start &amp; Timestamp Verification: When you confirm a project start, we automatically log the exact submission timestamp and payment reference solely to verify eligibility under our 30-minute cancellation and refund window and to maintain accurate accounting records.</p>
              <p>
                8.4 Payment data — Payments are processed via third-party providers including Payoneer; we do not store full card or bank details.{' '}
                <a
                  href="https://www.payoneer.com/legal/privacy-policy/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-gold)] hover:text-[var(--text-primary)] underline transition-colors"
                >
                  Payoneer privacy policy
                </a>
                .
              </p>
              <p>8.5 Sharing — We do not sell, rent, or trade personal information. We share only with payment processors, hosting providers, and authorities where required by law.</p>
              <p>8.6 Retention — Records are kept for the service relationship plus warranty and legal/accounting periods, then deleted or anonymized.</p>
              <p>8.7 Security — Access controls and reasonable technical safeguards apply; credentials, keys, code, and logs are restricted to authorized personnel.</p>
              <p>8.8 International transfers — Data may be transferred to and processed in countries other than yours; reasonable steps are taken to keep transfers protected.</p>
              <p>8.9 Your rights — You may request access, correction, or deletion via the contact section of our website.</p>
            </div>
          </article>

          {/* 9. User Guide (for clients) */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3.5">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              9. User Guide (for clients)
            </h2>
            <div className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>To start: confirm the mockup in writing, then pay the 50% advance.</p>
              <p>Before we start: make sure the payment shows as cleared in Payoneer, not just processing.</p>
              <p>Before handover: settle the final 50%; ownership transfers only after it clears.</p>
              <p>If something breaks: message our official support channel — the 6-hour clock starts then.</p>
              <p>Keep hosting active: the monthly fee keeps your site online, secured, and monitored.</p>
              <p>Questions about your data: use the contact section to request access, correction, or deletion.</p>
            </div>
          </article>

          {/* 10. General */}
          <article className="bg-[var(--bg-surface)] rounded-[12px] p-6 sm:p-8 border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-3.5">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              10. General
            </h2>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              <p>10.1 Cookies — The website may use cookies or analytics; you can control cookies through your browser.</p>
              <p>10.2 Changes — Material changes are posted here with a revised effective date.</p>
              <p>
                10.3 Contact — For all inquiries, use the email or WhatsApp in the contact section of{' '}
                <a
                  href="https://www.devsupport.asia/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-gold)] hover:text-[var(--text-primary)] underline transition-colors"
                >
                  https://www.devsupport.asia/
                </a>
                .
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
