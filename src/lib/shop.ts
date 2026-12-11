import type Stripe from "stripe";

/** Quantité maximale par produit et par commande */
export const MAX_PER_ITEM = 10;

/** Durée de réservation du stock pendant le paiement (Stripe impose 30 min minimum) */
export const CHECKOUT_MINUTES = 30;

// VALEURS PROVISOIRES : à fixer avec l'artiste
export const SHIPPING = {
  label: "Envoi en France métropolitaine",
  cents: 450,
  countries: [
    "FR",
  ] as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[],
};

export function formatPrice(cents: number) {
  return (cents / 100).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  });
}