export interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  monthlyCredits: number;
  features: string[];
  isActive: boolean;
}

export interface BillingEvent {
  id?: string;
  userId: string;
  provider: "stripe" | "paymongo" | "xendit" | "dragonpay" | "manual";
  providerReference?: string;
  amount: number;
  status: string;
  createdAt?: unknown;
}
