# Firebase setup

1. Open https://console.firebase.google.com/ and create a Firebase project named DailyMood.
2. Add a Web app to the project and copy its Firebase config into a local `.env.local` file (use `.env.example` as a template).
3. In **Authentication → Sign-in method**, enable **Email/Password**.
4. In **Firestore Database**, create a database. Start in production mode.
5. Publish the rules from `firestore.rules` in the Firestore Rules tab.
6. Install dependencies with `npm install`, then run `npm run dev`.

Do not commit `.env.local`. It contains project configuration and is excluded by `.gitignore`.

## Current integration

- Firebase app, Authentication, and Firestore clients are initialized from environment variables.
- Email registration, login, and logout helpers are in `lib/auth.ts`.
- Private day-entry read/write helpers are in `lib/dayEntries.ts`.
- Day ratings are validated to the original 1–12 range.
- User day documents are stored at `users/{uid}/days/{YYYY-MM-DD}`.
- Friend-facing statistics are designed to live separately in `sharedStats/{uid}`; diary notes must never be copied there.

The Firebase project must be created and configured by the project owner. No credentials or live Firebase project have been connected from this repository yet.
