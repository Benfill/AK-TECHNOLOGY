import { getServerLang } from "@/lib/i18n/server";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function TermsPage() {
  const lang = getServerLang();
  const store = SITE.builder;

  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
          {lang === "fr" ? "Conditions d’utilisation" : "Terms of Service"}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {lang === "fr" ? "Règles et conditions d’utilisation du site." : "Rules for using the website."}
        </p>
      </div>

      <div className="prose prose-slate max-w-none rounded-3xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
        {lang === "fr" ? (
          <>
            <h2>Introduction</h2>
            <p>
              Bienvenue sur <strong>{store}</strong>. En accédant ou en utilisant le site, vous acceptez ces conditions.
              Si vous n’êtes pas d’accord, veuillez ne pas utiliser nos services.
            </p>

            <h2>Utilisation du site</h2>
            <p>
              Vous acceptez d’utiliser le site uniquement à des fins légales. Vous ne devez pas l’utiliser d’une manière
              qui pourrait endommager, désactiver ou interférer avec le site ou les autres utilisateurs.
            </p>

            <h2>Produits et services</h2>
            <p>
              <strong>{store}</strong> propose des produits et services à la vente en ligne. En passant commande, vous
              acceptez de payer le prix affiché, incluant taxes et frais applicables.
            </p>

            <h2>Création de compte</h2>
            <p>
              Certaines fonctionnalités peuvent nécessiter un compte. Vous êtes responsable de la sécurité de vos
              identifiants.
            </p>

            <h2>Propriété intellectuelle</h2>
            <p>
              Tout le contenu (textes, images, logos, graphismes) appartient à <strong>{store}</strong> et est protégé
              par le droit d’auteur. Aucune reproduction sans autorisation écrite.
            </p>

            <h2>Limitation de responsabilité</h2>
            <p>
              <strong>{store}</strong> n’est pas responsable des dommages indirects, accessoires ou consécutifs dans la
              limite autorisée par la loi.
            </p>

            <h2>Droit applicable</h2>
            <p>
              Ces conditions sont régies par les lois du Royaume‑Uni. Les litiges sont soumis aux tribunaux britanniques.
            </p>

            <h2>Modifications</h2>
            <p>
              Nous pouvons mettre à jour ces conditions à tout moment. L’utilisation continue du site vaut acceptation.
            </p>

            <h2>Contact</h2>
            <p>
              Pour toute question : <strong>{SITE.email}</strong>
            </p>
          </>
        ) : (
          <>
            <h2>Introduction</h2>
            <p>
              Welcome to <strong>{store}</strong>. These Terms of Service explain the rules for using our website. By
              accessing or using our website, you agree to these terms. If you do not agree, please do not use our
              services.
            </p>

            <h2>Use of Website</h2>
            <p>
              You agree to use the website only for lawful purposes. You must not use it in a way that could damage,
              disable, or interfere with the website or other users.
            </p>

            <h2>Products and Services</h2>
            <p>
              <strong>{store}</strong> offers products and services for sale online. By placing an order, you agree to
              pay the listed price, including any applicable taxes and shipping fees.
            </p>

            <h2>Account Registration</h2>
            <p>
              Some features may require an account. You are responsible for keeping your account information secure and
              limiting access to your account.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              All website content, including text, images, logos, and graphics, belongs to <strong>{store}</strong> and
              is protected by copyright law. No content may be reproduced without written permission.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              <strong>{store}</strong> is not liable for indirect, incidental, or consequential damages resulting from
              use of the website or products, to the maximum extent allowed by law.
            </p>

            <h2>Governing Law</h2>
            <p>
              These terms are governed by the laws of the United Kingdom. Any disputes are subject to UK courts.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We may update these Terms of Service at any time. Continued use of the website after changes means you
              accept the updated terms.
            </p>

            <h2>Contact Us</h2>
            <p>
              For questions about these terms, contact: <strong>{SITE.email}</strong>
            </p>
          </>
        )}
      </div>
    </main>
  );
}
