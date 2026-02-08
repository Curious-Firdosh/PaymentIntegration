import Stripe from "stripe";

if(!process.env.STRIPE_SECRET_KEY) {
    throw new Error("Stripe Seceret Key is not Set")
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY , {
    apiVersion :'2026-01-28.clover'
})