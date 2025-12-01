import { json } from "@sveltejs/kit";
import sgMail from "@sendgrid/mail";
import {
  SENDGRID_API_KEY,
  STRIPE_WEBHOOK_SECRET,
  STRIPE_API_KEY,
} from "$env/static/private";
import Stripe from "stripe";

const stripe = new Stripe(STRIPE_API_KEY, { apiVersion: "2022-11-15" });

sgMail.setApiKey(SENDGRID_API_KEY);

const PDF_GUIDE_URL =
  "https://narrify-public.s3.eu-central-1.amazonaws.com/sample.pdf"; // Replace with your actual PDF URL

export async function POST({ request }) {
  const body = await request.text(); // Get the raw body
  const signature = request.headers.get("stripe-signature") || "";

  try {
    const stripeEvent = stripe.webhooks.constructEvent(
      body,
      signature,
      STRIPE_WEBHOOK_SECRET
    );

    const customerEmail = stripeEvent.data.object.customer_details.email;
    const customerName = stripeEvent.data.object.customer_details.name;

    const response = await fetch(PDF_GUIDE_URL);
    const pdfBuffer = await response.arrayBuffer();
    const base64Pdf = Buffer.from(pdfBuffer).toString("base64");

    const message = {
    to: customerEmail,
    from: 'mcquire.alexander@gmail.com',
    subject: "Purchase Confirmation - The Scotland Travel Guide",
    html:`
    <h1>Thank you for your purchase, ${customerName}!</h1>
    <p>We appreciate your business and hope you enjoy your new travel guide.</p>
    <p>If you have any questions or need further assistance, feel free to reach out to us at any time.</p>
    <p>Safe travels!</p>
    <p>Best regards,<br/>Alex</p>
    `,
    attachments:[{
        content: base64Pdf,
        filename: "The_Scotland_Travel_Guide.pdf",
        type: "application/pdf",
        disposition: "attachment"
    }]}

    await sgMail.send(message);
    return json({ response: "Email sent" });
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }
}