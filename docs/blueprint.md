# **App Name**: Sinergia Capital

## Core Features:

- Group Creation/Joining: Create a new investment group or join an existing one with the same capital and term.  System redirects the user to join an existing group to accelerate quorum if available. It uses logic to manage new and existing groups, checking for matching parameters. The creation of groups with the same values of capital and time should be automatically redirected.
- Personalized Dashboard: Displays the user's ORDEN ID, access to a detailed payment schedule, payment history, and credit information (advanced or bid payments). The current spot rate is extracted by the app automatically from an external provider to generate a conversion for those who chose to pay in local currency.
- Bidding Process and Smart Bidding: Functionality to allow members of 'Active' groups to bid, the option to set a maximum bid (automatic proxy bidding) for the system to bid automatically until the maximum bid. Smart bidding prevents draws and increases revenue.
- Auction Module: A secondary market that provides users to offer a plan to a new investor. All operations performed through this feature require authentication.
- Liquidity and Smart Notifications: Live bidding event with alerts. Alert Push to all members prior the bidding is about to start and automatic extension of time in the case that an offer is beaten at the last 3 minutes.
- User Scoring: User rating to determine user reliability for buyers in the Auction module. The User scoring will calculate user's metrics as age, completed operations and on-time paying habit.
- Support Omnicanal Nivel 1 (AI): Chatbot tool for FAQs about account statements, sweepstakes dates and uploading documentation. Use the LLM tool to check current plan's information, provide customer assistance and handle file uploads, routing complex problems to humans.

## Style Guidelines:

- Primary color: Strong blue (#2962FF), to create a solid, dependable, and trustworthy aesthetic.
- Background color: Very light blue (#F0F5FF).
- Accent color: Analogous hue that is slightly purple and less saturated than the primary color, for UI elements such as buttons and links (#637BFF).
- Headline font: 'Space Grotesk' (sans-serif) for headlines and emphasis; body font: 'Inter' (sans-serif) for readability in detailed sections.
- Minimalist icons that represent key financial actions. The color of the icons must follow the palette chosen.
- Card-based layout for groups, providing a clear overview. Consistent margins and padding for readability.
- Subtle transitions for changes in financial data (e.g., earnings, bidding updates).