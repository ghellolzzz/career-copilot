import { createCheckoutSession } from '../services/stripeService.js';
import supabase from '../models/supabaseClient.js';

export async function checkout(req, res, next) {
  try {
    const { email } = req.user;
    const priceId = process.env.PRO_PLAN_PRICE_ID;
    const successUrl = `${process.env.PUBLIC_APP_URL}/settings?billing=success`;
    const cancelUrl = `${process.env.PUBLIC_APP_URL}/settings?billing=cancel`;
    const session = await createCheckoutSession({ customerEmail: email, priceId, successUrl, cancelUrl });
    res.json({ url: session.url });
  } catch (err) {
    next(err);
  }
}

export async function webhook(req, res, next) {
  try {
    const event = req.body;
    if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.created') {
      const sub = event.data.object;
      const stripeCustomerId = sub.customer;
      await supabase
        .from('subscriptions')
        .upsert({
          stripe_customer_id: stripeCustomerId,
          stripe_sub_id: sub.id,
          plan: 'pro',
          status: sub.status
        });
    }
    res.json({ received: true });
  } catch (err) {
    next(err);
  }
}
