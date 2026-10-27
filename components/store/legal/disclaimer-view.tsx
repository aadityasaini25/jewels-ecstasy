import React from "react";
import { type Locale } from "@/config/i18n.config";
import { StoreBreadcrumb } from "@/components/store/store-breadcrumb";

interface DisclaimerViewProps {
  locale: string;
  storeDefault: Locale;
}

export function DisclaimerView({ locale, storeDefault }: DisclaimerViewProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <StoreBreadcrumb
          locale={locale}
          storeDefault={storeDefault}
          items={[{ label: "Disclaimer" }]}
        />

        {/* Header: Simple Disclaimer page heading */}
        <header className="mt-6 pb-6 border-b border-stone-200 dark:border-stone-800">
          <h1 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-stone-900 dark:text-stone-100">
            Disclaimer
          </h1>
        </header>

        {/* Disclaimer Content: Solely the single exact paragraph from disclaimer.pdf */}
        <article className="mt-8">
          <p className="text-[15px] sm:text-base leading-relaxed text-stone-700 dark:text-stone-300">
            The website owner or third party or content provider is not responsible for any loss, damage, liability, expense, personal injury or of any nature what so ever suffered directly or indirectly by you or third party while or after using or accessing this website or information contained in this website.
          </p>
        </article>

        {/* Customer Support & Registered Office (Independently verified against client-provided terms and conditions.pdf) */}
        <section className="mt-14 pt-8 border-t border-stone-200 dark:border-stone-800">
          <div className="bg-stone-50 dark:bg-stone-900/40 rounded-lg p-6 sm:p-8 border border-stone-200/80 dark:border-stone-800/80">
            <h2 className="text-base font-serif font-semibold text-stone-900 dark:text-stone-100">
              Registered Office
            </h2>
            <div className="mt-3 text-xs sm:text-sm text-stone-600 dark:text-stone-400 space-y-1">
              <p>
                <strong>Operating Entity:</strong> Keshav Gold
              </p>
              <p>
                <strong>Registered Place of Business:</strong> S.N. 1546, Chavdi Chawk, Kukdel, Shahada, Nandurbar, 425409
              </p>
              <p>
                <strong>Website:</strong> jewelsecstasy.com
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
