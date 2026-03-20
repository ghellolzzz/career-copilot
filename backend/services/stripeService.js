import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecret ? new Stripe(stripeSecret) : null;

export function getStripe() {
  if (!stripe) throw new Error('Stripe not configured');
  return stripe;
}

export async function createCheckoutSession({ customerEmail, priceId, successUrl, cancelUrl }) {
  const client = getStripe();
  return client.checkout.sessions.create({
    mode: 'subscription',
    customer_email: customerEmail,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl
  });
}
