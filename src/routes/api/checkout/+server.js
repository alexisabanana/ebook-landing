import Stripe from "stripe";
import { PRICE_ID, STRIPE_API_KEY } from "$env/static/private";
import { PUBLIC_FRONTEND_URL } from "$env/static/public";
import { json } from "@sveltejs/kit";

const stripe = new Stripe(STRIPE_API_KEY);

export async function POST() {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price: PRICE_ID,
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${PUBLIC_FRONTEND_URL}/checkout/success`,
    cancel_url: `${PUBLIC_FRONTEND_URL}/checkout/failure`,
  });
  
  // Return the full URL for redirection
  return json({ 
    url: session.url,
    // You can still include sessionId if you need it elsewhere
    sessionId: session.id 
  });
}
