# SlideWise AI

SlideWise AI is a modern SaaS MVP for AI-powered presentation creation. Users can sign up, receive a Free plan with 5 credits, generate structured slide decks with speaker notes, edit slides, save projects, view credits, and prepare exports.

## Features

- Next.js App Router, TypeScript, and Tailwind CSS
- Firebase Authentication with email/password signup and login
- Firestore user profiles, presentations, credit transactions, plans, and billing placeholders
- Firebase Storage rules prepared for future uploaded assets and exported files
- Firebase Admin SDK used only in server API routes
- Secure OpenAI API route for structured JSON presentation generation
- Server-side credit deduction with Firestore transactions
- Editable slide editor with title, subtitle, bullets, speaker notes, layout, visual suggestions, and theme preview
- Presentation view mode with next/previous controls and speaker notes toggle
- Pricing, credits, billing placeholder, account settings, and admin placeholder pages
- Firebase security rules and storage rules included

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Firebase Authentication
- Cloud Firestore
- Firebase Storage
- Firebase Admin SDK
- OpenAI API
- Lucide React icons
- Zod validation

## Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

On Windows PowerShell, if `npm` is blocked by execution policy, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

OPENAI_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`NEXT_PUBLIC_FIREBASE_*` values are safe for the frontend. `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, and `OPENAI_API_KEY` must stay server-side only.

## Firebase Setup

1. Create a Firebase project.
2. Enable Firebase Authentication with Email/Password.
3. Create a Firestore database.
4. Enable Firebase Storage.
5. Create a Firebase Admin service account.
6. Add the service account client email and private key to `.env.local`.
7. Publish `firestore.rules` and `storage.rules` in Firebase Console or Firebase CLI.

For private keys, keep escaped newlines in `.env.local`; the app converts `\n` to real newlines.

## Firestore Collections

`users/{uid}`

- `uid`
- `fullName`
- `email`
- `plan`
- `subscriptionStatus`
- `creditsBalance`
- `monthlyCreditLimit`
- `creditsResetAt`
- `role`
- `createdAt`
- `updatedAt`

`presentations/{presentationId}`

- `userId`
- `title`
- `description`
- `style`
- `audience`
- `slideCount`
- `status`
- `theme`
- `slides`
- `createdAt`
- `updatedAt`

`creditTransactions/{transactionId}`

- `userId`
- `presentationId`
- `actionType`
- `creditsUsed`
- `creditsAdded`
- `description`
- `createdAt`

Other prepared collections: `subscriptionPlans` and `billingEvents`.

## AI Generation Flow

The client sends a Firebase ID token to `POST /api/generate-presentation`.

The server route:

1. Verifies the Firebase ID token.
2. Validates and sanitizes input.
3. Calculates required credits.
4. Reads the user document with Firebase Admin SDK.
5. Deducts credits in a Firestore transaction.
6. Calls OpenAI with `OPENAI_API_KEY`.
7. Parses structured JSON.
8. Saves the presentation.
9. Logs a credit transaction.
10. Returns the saved presentation ID.

The frontend never sees the OpenAI key or Firebase Admin credentials.

## Credits

Credit costs:

- 1 slide = 1 credit
- 5 slides = 5 credits
- 10 slides = 10 credits
- 15 slides = 15 credits
- 20 slides = 20 credits
- PowerPoint export = 2 credits
- Rewrite slide = 1 credit, future feature
- Speaker notes only = 3 credits, future feature
- AI image generation = 5 to 10 credits per image, future feature

Credit checks in the UI are informational only. Actual checks and deductions happen in server API routes.

## Pricing Plans

Plans are currently shown as placeholders:

- Free Plan: ₱0/month, 5 credits/month
- Starter Plan: ₱199/month, 50 credits/month
- Pro Plan: ₱499/month, 180 credits/month
- Premium Plan: ₱999/month, 450 credits/month
- Team Plan: ₱1,999/month, 1,000 credits/month

To change plans, update the pricing page and later seed `subscriptionPlans` in Firestore.

## Payment Preparation

`src/services/billingService.ts` includes placeholders for:

- `createCheckoutSession()`
- `getSubscriptionStatus()`
- `updateUserPlan()`
- `handleWebhookEvent()`
- `resetMonthlyCredits()`

Before production billing, add provider-specific checkout logic and webhook signature verification for Stripe, PayMongo, Xendit, or Dragonpay.

## Export Preparation

PDF export currently uses browser print. PowerPoint export is a secure placeholder route at `POST /api/export-pptx` and deducts 2 credits. Future implementation should use PptxGenJS and store generated files in Firebase Storage under user-owned paths.

## Security Reminders

- Do not expose `OPENAI_API_KEY` on the frontend.
- Do not expose Firebase Admin SDK credentials on the frontend.
- Keep all AI generation and credit deduction server-side.
- Enforce Firestore and Storage rules before production.
- Add production rate limiting with Upstash Redis, Firebase App Check, Cloud Functions, or middleware.
- Add abuse prevention for rapid generation attempts and suspicious credit use.
- Enforce admin-only permissions server-side for admin APIs.
- Verify payment webhooks before updating plans, credits, or billing events.

## Future Roadmap

- Rewrite slide
- Make presentation shorter or longer
- Change tone
- Generate quiz
- Generate handout
- Generate sermon-style outline
- Generate speaker notes only
- Generate AI images
- Suggest slide design
- Convert document to presentation
- Import PDF/PPTX
- Brand kit
- Team workspaces
- Real PDF/PPTX export
- Real subscriptions and credit packs
