import React from "react";
import { type Locale } from "@/config/i18n.config";
import { StoreBreadcrumb } from "@/components/store/store-breadcrumb";

interface TermsViewProps {
  /** Store phone from Admin → Settings; hidden when not set. */
  helpline?: string;
  locale: string;
  storeDefault: Locale;
}

export function TermsView({ locale, storeDefault, helpline }: TermsViewProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <StoreBreadcrumb
          locale={locale}
          storeDefault={storeDefault}
          items={[{ label: "Terms & Conditions" }]}
        />

        {/* Header: Simple Terms & Conditions heading */}
        <header className="mt-6 pb-6 border-b border-stone-200 dark:border-stone-800">
          <h1 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-stone-900 dark:text-stone-100">
            Terms &amp; Conditions
          </h1>
        </header>

        {/* Terms & Conditions Content: Strictly the client-supplied text from terms and conditions.pdf */}
        <article className="mt-8 space-y-8 text-stone-700 dark:text-stone-300">
          {/* Section 1: Opening ownership, agreement, and trademarks */}
          <section className="space-y-4">
            <p className="text-[15px] sm:text-base leading-relaxed">
              This website jewelsecstasy.com is owned and operated by Keshav Gold, having its registered place of business at S.N. 1546, Chavdi Chawk, Kukdel, Shahada, Nandurbar, 425409.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed">
              By accessing and using the services provided by our website you grant your consent and agreement to be bound by the terms and conditions mentioned herein.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed">
              The trademarks, names and logos are registered and unregistered of the website owner, nothing contained in this website shall be construed as granting any right to use any trademark without the prior written permission of the owner.
            </p>
          </section>

          {/* Section 2: Pricing */}
          <section>
            <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-100 border-b border-stone-200 dark:border-stone-800 pb-2 mb-4">
              Pricing:
            </h2>
            <div className="space-y-4">
              <p className="text-[15px] sm:text-base leading-relaxed">
                Our pricing is calculated using current precious metals and gems prices to provide you the best possible value. The pricing also depends on demand, supply and availability of precious metals and gems.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed">
                These prices do change from time to time, owing to fluctuations in prices of precious metals and gems prices, so our prices are going to change accordindly. Prices are subject to change without notice or intimation.
              </p>
            </div>
          </section>

          {/* Section 3: Delivery Schedule */}
          <section>
            <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-100 border-b border-stone-200 dark:border-stone-800 pb-2 mb-4">
              Delivery Schedule:
            </h2>
            <div className="space-y-4">
              <p className="text-[15px] sm:text-base leading-relaxed">
                The exact delivery date will be provided to you when your order is ready for dispatch, you can also track the order by clicking on Track Order and find delivery status.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed">
                From the day of confirmation of order, the product is delivered within 10 to 15 working days in India provided such delivery is not delayed by government or any government authority or any authority working or acting on behalf or as per directions of government.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed">
                We provide free shipping to all locations across India.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed">
                Our jewellery is custom made, and we provide hallmarked and certified jewellery and gems from authorised hallmarking and certifying centers and agencies only. Therefore maximum 8 working days may be required for dispatch after receiving cleared payments, in case any additional time period required for dispatch you will be informed about the same immediately.
              </p>
            </div>
          </section>

          {/* Section 4: Offers & Discounts */}
          <section>
            <h2 className="text-xl font-serif font-semibold text-stone-900 dark:text-stone-100 border-b border-stone-200 dark:border-stone-800 pb-2 mb-4">
              Offers &amp; Discounts:
            </h2>
            <div className="space-y-4">
              <p className="text-[15px] sm:text-base leading-relaxed">
                Special offers and discounts is valid only on specific jewellery or designs.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed">
                These offers may change or amend from time to time.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed">
                The terms and conditions may be updated, changed, altered or amended from time to time as and when required.
              </p>
            </div>
          </section>
        </article>

        {/* Registered Office & Government Statutory Compliance */}
        <section className="mt-14 pt-8 border-t border-stone-200 dark:border-stone-800">
          <div className="bg-stone-50 dark:bg-stone-900/40 rounded-lg p-6 sm:p-8 border border-stone-200/80 dark:border-stone-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-3 mb-4">
              <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
                Registered Office &amp; Statutory Details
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
                  <strong>Legal Name:</strong> Neel Hitesh Sonar (Proprietor)
                </p>
                <p>
                  <strong>Trade Name:</strong> Keshav Gold
                </p>
                <p>
                  <strong>Operating Brand:</strong> jewelsecstasy.com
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
                    <strong>Customer Helpline:</strong> {helpline} (Mon – Sat, 10 AM – 7 PM)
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
