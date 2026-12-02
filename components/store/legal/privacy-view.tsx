import React from "react";
import { type Locale } from "@/config/i18n.config";
import { StoreBreadcrumb } from "@/components/store/store-breadcrumb";

interface PrivacyViewProps {
  /** Store phone from Admin → Settings; hidden when not set. */
  helpline?: string;
  locale: string;
  storeDefault: Locale;
}

export function PrivacyView({ locale, storeDefault, helpline }: PrivacyViewProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <StoreBreadcrumb
          locale={locale}
          storeDefault={storeDefault}
          items={[{ label: "Privacy Policy" }]}
        />

        {/* Header: Simple Privacy Policy page heading */}
        <header className="mt-6 pb-6 border-b border-stone-200 dark:border-stone-800">
          <h1 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-stone-900 dark:text-stone-100">
            Privacy Policy
          </h1>
        </header>

        {/* Privacy Policy Content: Strictly the client-supplied text from privacy policy.pdf */}
        <article className="mt-8 space-y-6 text-stone-700 dark:text-stone-300">
          {/* Paragraph 1: Online business and privacy precautions */}
          <p className="text-[15px] sm:text-base leading-relaxed">
            We Jewels Ecstasy carry out business by online mode through our website, we respect your privacy and are commited to take reasonable precautions to protect your information and comply with our obligation related to policy.
          </p>

          {/* Paragraph 2: General information collection */}
          <p className="text-[15px] sm:text-base leading-relaxed">
            We collect your information through various interactions with you on the platform and the manner in which information is collected is used by us.
          </p>

          {/* Paragraph 3: Registration, device, and payment information collected */}
          <p className="text-[15px] sm:text-base leading-relaxed">
            We collect your information provided by you on registration as your first name, last name, email, address, mobile number, age, gender, date of birth. We also collect your device information, IP address, domain server, web browser, network carrier. We also collect information when you make payment as card number, bank account details.
          </p>

          {/* Paragraph 4: Policy updates */}
          <p className="text-[15px] sm:text-base leading-relaxed">
            The privacy policy may be updated, changed, altered or amended from time to time as and when required.
          </p>

          {/* Heading 2: Use Of Information */}
          <section className="pt-4">
            <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-100 border-b border-stone-200 dark:border-stone-800 pb-2 mb-6">
              Use Of Information:
            </h2>

            <div className="space-y-6">
              {/* Paragraph 5: Uses of personal information */}
              <p className="text-[15px] sm:text-base leading-relaxed">
                We use your personal information for general business purposes as to provide you the products or services and to share you the details as registration confirmation, offer details, order confirmation details, payment received details, sending invoices, dispatch details, delivery partner details.
              </p>

              {/* Paragraph 6: Sharing with third parties */}
              <p className="text-[15px] sm:text-base leading-relaxed">
                We may share your information with third parties who are acting on behalf of us such as delivery agents or partners, marketing team, customer care team, customer research team.
              </p>

              {/* Paragraph 7: Consent through platform use */}
              <p className="text-[15px] sm:text-base leading-relaxed">
                By using or browsing our platform you provide consent to us to use your personal and other information as mentioned in this privacy policy.
              </p>

              {/* Paragraph 8: Data retention */}
              <p className="text-[15px] sm:text-base leading-relaxed">
                We may retain or store your personal data or information for fulfilling the purpose for which such data or information is collected.
              </p>
            </div>
          </section>
        </article>

        {/* Customer Support & Registered Office & Statutory Grievance Redressal */}
        <section className="mt-14 pt-8 border-t border-stone-200 dark:border-stone-800">
          <div className="bg-stone-50 dark:bg-stone-900/40 rounded-lg p-6 sm:p-8 border border-stone-200/80 dark:border-stone-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-3 mb-4">
              <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
                Registered Office &amp; Grievance Redressal
              </h2>
              <a
                href="/licence.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-400 hover:underline"
              >
                <span>View Govt. Registration Certificate (GST REG-06)</span>
                <span>&rarr;</span>
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              <div className="space-y-1.5">
                <p>
                  <strong>Legal Entity:</strong> Neel Hitesh Sonar (Proprietor)
                </p>
                <p>
                  <strong>Trade Name:</strong> Keshav Gold
                </p>
                <p>
                  <strong>Online Brand:</strong> jewelsecstasy.com
                </p>
                <p>
                  <strong>GSTIN:</strong> <span className="font-mono font-semibold text-stone-900 dark:text-stone-100">27OVIPS7123H2ZV</span>
                </p>
              </div>
              <div className="space-y-1.5">
                <p>
                  <strong>Registered Place of Business:</strong> Floor 1, S. N. 1546, Chavdi Chawk, Kukdel, Shahada, District Nandurbar, Maharashtra - 425409
                </p>
                <p>
                  <strong>Grievance Officer:</strong> Neel Hitesh Sonar (<a href="mailto:grievance@jewelsecstasy.com" className="text-stone-900 dark:text-stone-100 underline">grievance@jewelsecstasy.com</a>)
                </p>
                {helpline ? (
                  <p>
                    <strong>Contact Helpline:</strong> {helpline}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
