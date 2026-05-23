export interface AppUser {
  uid: string;
  fullName: string;
  email: string;
  plan: "free" | "starter" | "pro" | "premium" | "team";
  subscriptionStatus: "inactive" | "active" | "past_due" | "canceled";
  creditsBalance: number;
  monthlyCreditLimit: number;
  creditsResetAt: unknown;
  role: "user" | "admin";
  createdAt?: unknown;
  updatedAt?: unknown;
}
