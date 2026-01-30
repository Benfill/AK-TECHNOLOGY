import { getServerLang } from "@/lib/i18n/server";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function PrivacyPolicyPage() {
  const lang = getServerLang();
  const store = SITE.builder;

  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
          {lang === "fr" ? "Politique de confidentialité" : "Privacy Policy"}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {lang === "fr"
            ? "Comment nous collectons, utilisons et protégeons vos données."
            : "How we collect, use, and protect your data."}
        </p>
      </div>

      <div className="prose prose-slate max-w-none rounded-3xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
        {lang === "fr" ? (
          <>
            <h2>Introduction</h2>
            <p>
              Chez <strong>{store}</strong>, nous nous engageons à protéger la vie privée et la sécurité des données de
              nos clients. Cette politique explique comment nous collectons, utilisons et protégeons vos informations.
            </p>

            <h2>Informations collectées</h2>
            <p>
              Lorsque vous utilisez <strong>{store}</strong>, nous pouvons collecter des informations personnelles
              telles que votre nom, email, adresse de livraison et détails de paiement. Nous pouvons également collecter
              des informations non personnelles (adresse IP, navigation) afin d’améliorer nos services.
            </p>

            <h2>Utilisation des informations</h2>
            <p>
              Nous utilisons ces informations pour traiter les commandes, communiquer avec vous, personnaliser votre
              expérience et améliorer les performances du site. Nous ne partageons pas vos données à des tiers à des
              fins marketing sans votre consentement explicite.
            </p>

            <h2>Sécurité des données</h2>
            <p>
              Nous utilisons des mesures de sécurité standards pour protéger vos données contre tout accès non autorisé.
              Les informations de paiement sont chiffrées via SSL afin de sécuriser les transactions.
            </p>

            <h2>Cookies</h2>
            <p>
              <strong>{store}</strong> utilise des cookies pour améliorer votre navigation et fournir un contenu
              pertinent. En utilisant le site, vous acceptez l’utilisation de cookies.
            </p>

            <h2>Vos droits</h2>
            <p>
              Vous pouvez accéder, mettre à jour ou supprimer vos informations. Pour toute demande, contactez-nous via
              les coordonnées ci-dessous.
            </p>

            <h2>Modifications</h2>
            <p>
              Nous pouvons mettre à jour cette politique à tout moment. Les mises à jour seront publiées sur cette
              page.
            </p>

            <h2>Contact</h2>
            <p>
              Email: <strong>{SITE.email}</strong>
              <br />
              Téléphone: <strong>{SITE.phoneDisplay}</strong>
            </p>
          </>
        ) : (
          <>
            <h2>Introduction</h2>
            <p>
              At <strong>{store}</strong>, we are committed to protecting the privacy and security of our customers’
              personal information. This Privacy Policy explains how we collect, use, and protect your data when you
              use our website or make a purchase.
            </p>

            <h2>Information We Collect</h2>
            <p>
              When you visit <strong>{store}</strong>, we may collect personal information such as your name, email
              address, shipping address, and payment details. We may also collect non-personal information such as your
              IP address and browsing behavior to improve our services.
            </p>

            <h2>How We Use Your Information</h2>
            <p>
              We use the information we collect to process orders, communicate with you about your purchases,
              personalize your shopping experience, and improve our website performance. We do not share your personal
              information with third parties for marketing purposes without your explicit consent.
            </p>

            <h2>Data Security</h2>
            <p>
              We use industry-standard security measures to protect your personal data from unauthorized access or
              disclosure. Payment information is encrypted using secure socket layer (SSL) technology to ensure safe
              transactions.
            </p>

            <h2>Cookies</h2>
            <p>
              <strong>{store}</strong> uses cookies to improve your browsing experience and provide relevant content. By
              using our website, you agree to our use of cookies.
            </p>

            <h2>Your Rights</h2>
            <p>
              You have the right to access, update, or delete your personal information stored with us. If you have any
              privacy concerns, please contact us using the details below.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We reserve the right to update this Privacy Policy at any time. Updates will be posted on this page.
              Please review it periodically.
            </p>

            <h2>Contact Us</h2>
            <p>
              Email: <strong>{SITE.email}</strong>
              <br />
              Phone: <strong>{SITE.phoneDisplay}</strong>
            </p>
          </>
        )}
      </div>
    </main>
  );
}
