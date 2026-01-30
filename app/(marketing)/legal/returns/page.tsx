import { getServerLang } from "@/lib/i18n/server";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function ReturnsPage() {
  const lang = getServerLang();
  const store = SITE.builder;

  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
          {lang === "fr" ? "Retours & remboursements" : "Return and Refund Policy"}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {lang === "fr" ? "Conditions de retour, remboursement et procédure." : "Return period, refunds, and how to initiate a return."}
        </p>
      </div>

      <div className="prose prose-slate max-w-none rounded-3xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
        {lang === "fr" ? (
          <>
            <h2>Période de retour</h2>
            <p>
              Chez <strong>{store}</strong>, la satisfaction client est importante. Vous pouvez demander un retour dans
              un délai de <strong>14 jours</strong> après la livraison.
            </p>

            <h2>Processus de remboursement</h2>
            <p>
              Après réception et inspection de l’article retourné, si le retour est approuvé, un remboursement de{" "}
              <strong>47%</strong> du montant payé sera effectué (déduction des frais de livraison et de préparation).
            </p>

            <h2>Éligibilité</h2>
            <ul>
              <li>L’article doit être inutilisé et dans le même état qu’à la réception</li>
              <li>Dans son emballage d’origine</li>
              <li>Une preuve d’achat ou un numéro de commande doit être fourni</li>
            </ul>

            <h2>Comment initier un retour</h2>
            <p>
              Contactez notre support à <strong>{SITE.email}</strong> avec les détails de votre commande. Nous vous
              communiquerons les instructions de retour.
            </p>

            <h2>Frais de retour</h2>
            <p>
              Les frais de retour sont à la charge du client. Nous recommandons un service de livraison avec suivi.
            </p>

            <h2>Délai de remboursement</h2>
            <p>
              Une fois le retour approuvé, le remboursement est traité sous quelques jours ouvrés selon votre moyen de
              paiement.
            </p>

            <h2>Contact</h2>
            <p>
              Pour toute question : <strong>{SITE.email}</strong>
            </p>
          </>
        ) : (
          <>
            <h2>Return Period</h2>
            <p>
              At <strong>{store}</strong>, customer satisfaction is important to us. You may request a return within{" "}
              <strong>14 days</strong> from the date of delivery.
            </p>

            <h2>Refund Process</h2>
            <p>
              After we receive your returned item, we will inspect it to confirm it meets our return requirements. If
              approved, a refund of <strong>47%</strong> of the paid price will be issued. This amount reflects
              deductions for original shipping and fulfillment services.
            </p>

            <h2>Eligibility for Returns</h2>
            <ul>
              <li>The item must be unused and in the same condition as received</li>
              <li>The item must be in its original packaging</li>
              <li>Proof of purchase or order number must be provided</li>
            </ul>

            <h2>How to Initiate a Return</h2>
            <p>
              To start a return, contact our customer support team at <strong>{SITE.email}</strong> with your order
              details. We will provide return instructions.
            </p>

            <h2>Return Shipping</h2>
            <p>
              Customers are responsible for return shipping costs. We recommend using a trackable shipping service.
            </p>

            <h2>Refund Timeline</h2>
            <p>
              Once your return is received and inspected, we will notify you of approval or rejection. Approved refunds
              are processed within several business days depending on your payment provider.
            </p>

            <h2>Contact Us</h2>
            <p>
              For return and refund questions, contact us at <strong>{SITE.email}</strong>.
            </p>
          </>
        )}
      </div>
    </main>
  );
}
