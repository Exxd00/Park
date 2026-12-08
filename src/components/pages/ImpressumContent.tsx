"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { company } from "@/data/company";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function ImpressumContent() {
  const { locale } = useLanguage();

  const content = {
    de: {
      title: "Impressum",
      accordingTo: "Angaben gemäß § 5 DDG",
      preFlightService: "Pre-Flight Parking Service",
      contactTitle: "Kontakt",
      phone: "Telefon",
      phoneAlt: "Telefon (alternativ)",
      email: "E-Mail",
      responsible: "Verantwortlich für den Inhalt",
      consumerDispute: "Verbraucherstreitbeilegung/Universalschlichtungsstelle",
      consumerDisputeText: "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      contentLiability: "Haftung für Inhalte",
      contentLiabilityText: "Für eigene Inhalte auf diesen Seiten sind wir nach den allgemeinen Gesetzen verantwortlich.",
      linkLiability: "Haftung für Links",
      linkLiabilityText: "Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.",
      copyright: "Urheberrecht",
      copyrightText: "Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.",
    },
    en: {
      title: "Imprint",
      accordingTo: "Provider information under section 5 of the German Digital Services Act (DDG)",
      preFlightService: "Pre-Flight Parking Service",
      contactTitle: "Contact",
      phone: "Phone",
      phoneAlt: "Phone (alternative)",
      email: "Email",
      responsible: "Responsible for content",
      consumerDispute: "Consumer dispute resolution/Universal arbitration board",
      consumerDisputeText: "We are not willing or obligated to participate in dispute resolution proceedings before a consumer arbitration board.",
      contentLiability: "Liability for content",
      contentLiabilityText: "We are responsible for our own content on these pages under applicable law.",
      linkLiability: "Liability for links",
      linkLiabilityText: "Our offer contains links to external third-party websites, over whose content we have no influence. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the pages is always responsible for the contents of the linked pages.",
      copyright: "Copyright",
      copyrightText: "The content and works created by the site operators on these pages are subject to German copyright law. Duplication, processing, distribution, and any kind of exploitation outside the limits of copyright law require the written consent of the respective author or creator.",
    },
  };

  const t = content[locale];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-16 md:pt-20">
        <div className="container py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-8 text-3xl font-bold text-slate-800">{t.title}</h1>

            <div className="prose prose-slate max-w-none">
              <h2>{t.accordingTo}</h2>
              <p>
                <strong>{company.name}</strong><br />
                {t.preFlightService}<br />
                {company.location.city}
              </p>

              <h2>{t.contactTitle}</h2>
              <p>
                {t.phone}: {company.contact.phone}<br />
                {t.phoneAlt}: {company.contact.phoneAlt}<br />
                {t.email}: {company.contact.email}
              </p>

              <h2>{t.responsible}</h2>
              <p>
                {company.name}<br />
                {company.location.city}
              </p>

              <h2>{t.consumerDispute}</h2>
              <p>{t.consumerDisputeText}</p>

              <h2>{t.contentLiability}</h2>
              <p>{t.contentLiabilityText}</p>

              <h2>{t.linkLiability}</h2>
              <p>{t.linkLiabilityText}</p>

              <h2>{t.copyright}</h2>
              <p>{t.copyrightText}</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
