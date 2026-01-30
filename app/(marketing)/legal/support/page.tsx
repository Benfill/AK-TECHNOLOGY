import { getServerLang } from "@/lib/i18n/server";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">{title}</h2>
      <div className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{children}</div>
    </section>
  );
}

export default function SupportPage() {
  const lang = getServerLang();

  const store = SITE.builder;
  const email = SITE.email;
  const phone = SITE.phoneDisplay;

  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
          {lang === "fr" ? "Support client" : "Customer Support"}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {lang === "fr"
            ? "Informations de contact, horaires et réseaux sociaux."
            : "Contact details, business hours, and social links."}
        </p>
      </div>

      <Section title={lang === "fr" ? "Informations de contact" : "Contact Information"}>
        <p>
          {lang === "fr"
            ? `Notre équipe support chez ${store} est disponible pour vous aider. Contactez-nous par email ou téléphone pour une assistance rapide.`
            : `Our dedicated customer support team at ${store} is available to assist you with any questions or concerns. Please feel free to contact us by email or phone for prompt assistance.`}
        </p>
        <ul className="mt-3 space-y-1">
          <li>
            <span className="font-semibold">Email:</span> {email}
          </li>
          <li>
            <span className="font-semibold">{lang === "fr" ? "Téléphone" : "Phone"}:</span> {phone}
          </li>
        </ul>
      </Section>

      <Section title={lang === "fr" ? "Horaires" : "Business Hours"}>
        <p>
          {lang === "fr"
            ? "Notre support est disponible pendant les horaires suivants :"
            : "Our customer support team is available during the following hours:"}
        </p>
        <p className="mt-2 font-semibold">
          {lang === "fr"
            ? "Lundi à vendredi : 9h00 – 17h00 (GMT)"
            : "Monday to Friday: 9:00 AM – 5:00 PM (GMT)"}
        </p>
      </Section>

      <Section title={lang === "fr" ? "Suivez-nous" : "Connect With Us"}>
        <p>
          {lang === "fr"
            ? "Suivez-nous sur les réseaux sociaux pour les nouveautés et promotions :"
            : "Stay updated with the latest news, promotions, and product releases by following us on our social media channels:"}
        </p>
        <ul className="mt-3 space-y-1">
          <li>
            <span className="font-semibold">Facebook:</span> {SITE.social.facebook}
          </li>
          <li>
            <span className="font-semibold">Instagram:</span> {SITE.social.instagram}
          </li>
          <li>
            <span className="font-semibold">LinkedIn:</span> {SITE.social.linkedin}
          </li>
        </ul>
      </Section>

      <Section title={lang === "fr" ? "Vos retours" : "Feedback"}>
        <p>
          {lang === "fr"
            ? `Nous apprécions vos retours pour améliorer votre expérience sur ${store}. Vous pouvez nous envoyer vos commentaires à ${email}.`
            : `We value your feedback and suggestions to help improve your shopping experience at ${store}. Please feel free to share any comments or recommendations with us at ${email}.`}
        </p>
        <p className="mt-3">
          {lang === "fr"
            ? `Merci d’avoir choisi ${store}. Nous avons hâte de vous servir.`
            : `Thank you for choosing ${store}. We look forward to serving you.`}
        </p>
      </Section>
    </main>
  );
}
