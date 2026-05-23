export async function createCheckoutSession() {
  // Placeholder: add Stripe, PayMongo, Xendit, or Dragonpay session creation here.
  return { url: null, status: "not_implemented" };
}

export async function getSubscriptionStatus() {
  return { status: "inactive", provider: null };
}

export async function updateUserPlan() {
  // Placeholder: enforce this server-side with verified payment state.
  return { status: "not_implemented" };
}

export async function handleWebhookEvent() {
  // Placeholder: verify webhook signatures before trusting any billing event.
  return { received: true };
}

export async function resetMonthlyCredits() {
  // Placeholder: run from a trusted scheduler or Cloud Function.
  return { status: "not_implemented" };
}
