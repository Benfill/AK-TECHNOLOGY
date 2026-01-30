import { getServerLang } from "@/lib/i18n/server";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function ShippingPage() {
  const lang = getServerLang();
  const store = SITE.builder;

  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
          {lang === "fr" ? "Politique de livraison" : "Shipping Policy"}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {lang === "fr" ? "Traitement, délais, suivi et restrictions." : "Processing time, shipping time, tracking, and restrictions."}
        </p>
      </div>

      <div className="prose prose-slate max-w-none rounded-3xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
        {lang === "fr" ? (
          <>
            <h2>Délai de préparation</h2>
            <p>
              Les commandes passées sur <strong>{store}</strong> sont généralement traitées sous <strong>1 à 3</strong>{" "}
              jours ouvrés. Après traitement, vous recevrez un email de confirmation avec les informations de suivi.
            </p>

            <h2>Délai de livraison</h2>
            <p>
              La livraison prend généralement <strong>2 à 3 semaines</strong> selon la destination et le transporteur.
              Les commandes internationales peuvent prendre plus de temps (douanes).
            </p>

            <h2>Livraison gratuite</h2>
            <p>
              Nous offrons la livraison gratuite sur toutes les commandes passées avec <strong>{store}</strong>.
            </p>

            <h2>Suivi</h2>
            <p>
              Les détails de suivi sont fournis dans l’email de confirmation. Contactez le support si vous avez besoin
              d’aide.
            </p>

            <h2>Restrictions</h2>
            <p>
              Nous livrons actuellement au Royaume‑Uni et dans certaines destinations internationales. Nous ne livrons
              pas aux boîtes postales ou adresses APO/FPO.
            </p>

            <h2>Retards</h2>
            <p>
              Des retards peuvent survenir (météo, transporteur, douanes). Si cela arrive, nous vous notifierons et
              ferons le nécessaire.
            </p>

            <h2>Contact</h2>
            <p>
              Pour toute question : <strong>{SITE.email}</strong>
            </p>
          </>
        ) : (
          <>
            <h2>Processing Time</h2>
            <p>
              Orders placed with <strong>{store}</strong> are usually processed within <strong>1 to 3</strong> business
              days. After processing, you will receive a confirmation email with tracking information.
            </p>

            <h2>Shipping Time</h2>
            <p>
              Shipping typically takes <strong>2 to 3 weeks</strong> depending on destination and shipping method.
              International orders may take longer due to customs procedures.
            </p>

            <h2>Free Shipping</h2>
            <p>
              We offer free shipping on all orders placed with <strong>{store}</strong>.
            </p>

            <h2>Order Tracking</h2>
            <p>
              Tracking details are provided in your shipping confirmation email. Contact customer support if you need
              help tracking your order.
            </p>

            <h2>Shipping Restrictions</h2>
            <p>
              We currently ship within the United Kingdom and selected international destinations. We do not ship to PO
              boxes or APO/FPO addresses.
            </p>

            <h2>Delayed Shipments</h2>
            <p>
              Delays may occur due to weather, carrier issues, or customs. If delays happen, we will notify you and work
              to resolve the issue.
            </p>

            <h2>Contact Us</h2>
            <p>
              For shipping questions, contact: <strong>{SITE.email}</strong>
            </p>
          </>
        )}
      </div>
    </main>
  );
}
