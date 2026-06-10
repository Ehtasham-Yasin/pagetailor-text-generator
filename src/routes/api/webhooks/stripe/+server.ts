import { json } from '@sveltejs/kit';
import Stripe from 'stripe';
import { privateEnv } from '$lib/server/env';
import { adminSupabase } from '$lib/server/supabase';

export const POST = async ({ request }) => {
  const stripe = new Stripe(privateEnv.stripeSecretKey);
  const sig = request.headers.get('stripe-signature');
  const body = await request.text();
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(body, sig || '', privateEnv.stripeWebhookSecret); }
  catch (err) { return json({ error: 'Invalid signature' }, { status: 400 }); }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    await adminSupabase.from('subscriptions').upsert({
      user_id: session.client_reference_id,
      stripe_customer_id: String(session.customer || ''),
      stripe_subscription_id: String(session.subscription || ''),
      plan: session.metadata?.plan || 'starter',
      status: 'active'
    }, { onConflict: 'user_id' });
  }
  return json({ received: true });
};
