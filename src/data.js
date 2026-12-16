export const QUICK_ACTIONS = [
  { key: "issue", title: "Report an issue", text: "Something broken or not working? Let us know.", icon: "AlertTriangle" },
  { key: "software", title: "Request software", text: "Get apps and licenses installed on your device.", icon: "AppWindow" },
  { key: "password", title: "Reset password", text: "Locked out or password expired? Reset it in minutes.", icon: "KeyRound" },
  { key: "device", title: "New device", text: "Order a laptop, monitor or accessories.", icon: "Laptop" },
];

/**
 * Seed tickets. Copied into localStorage on first visit; comments and status
 * changes made in the portal are saved there. Times are ISO strings.
 */
export const SEED_TICKETS = [
  {
    id: "INC-10482",
    type: "Incident",
    subject: "VPN disconnects every few minutes",
    category: "Network",
    subcategory: "VPN",
    status: "In progress",
    priority: "High",
    impact: "Single user",
    urgency: "High",
    channel: "Portal",
    createdAt: "2026-12-14T09:12:00",
    updatedAt: "2026-12-15T16:40:00",
    slaDue: "2026-12-16T17:00:00",
    assignee: "Priya Nair",
    assignmentGroup: "Network Operations",
    device: "Dell Latitude 7440 · LT-0391",
    description:
      "Since yesterday morning the GlobalProtect VPN drops roughly every 5–10 minutes while working from home. It reconnects on its own, but Teams calls and file transfers fail each time. Home Wi-Fi works fine for everything else.",
    attachments: ["vpn-client-log.txt", "error-screenshot.png"],
    comments: [
      { author: "System", role: "system", time: "2026-12-14T09:12:00", text: "Ticket created via portal and assigned to Network Operations." },
      { author: "Priya Nair", role: "agent", time: "2026-12-14T11:05:00", text: "Hi, thanks for the logs. I can see repeated tunnel renegotiation timeouts. Could you tell me your VPN client version and whether this also happens on a phone hotspot?" },
      { author: "requester", role: "user", time: "2026-12-14T12:30:00", text: "Client version is 6.1.3. I tried a hotspot for about 30 minutes and it didn't disconnect once." },
      { author: "Priya Nair", role: "agent", time: "2026-12-15T16:40:00", text: "That points to your home router dropping idle UDP sessions. I've pushed client 6.2.1 to your laptop, which keeps the tunnel alive. Please restart and let me know if it still drops." },
    ],
  },
  {
    id: "REQ-20317",
    type: "Service request",
    subject: "Install Figma on my laptop",
    category: "Software",
    subcategory: "Design tools",
    status: "Awaiting approval",
    priority: "Medium",
    impact: "Single user",
    urgency: "Medium",
    channel: "Chatbot",
    createdAt: "2026-12-13T14:20:00",
    updatedAt: "2026-12-14T10:02:00",
    slaDue: "2026-12-18T17:00:00",
    assignee: "Unassigned",
    assignmentGroup: "Software Licensing",
    device: "MacBook Pro 14\" · LT-0527",
    description:
      "I need Figma (desktop app, Professional license) to review and comment on the new onboarding designs with the product team. Expected to need it for the next 6 months.",
    attachments: [],
    comments: [
      { author: "System", role: "system", time: "2026-12-13T14:20:00", text: "Request raised through the virtual agent." },
      { author: "System", role: "system", time: "2026-12-13T14:21:00", text: "Approval requested from line manager Daniel Brooks (license cost: $15/month)." },
      { author: "Marco Silva", role: "agent", time: "2026-12-14T10:02:00", text: "We have 3 spare Professional seats, so as soon as your manager approves I can install it remotely the same day." },
    ],
  },
  {
    id: "INC-10455",
    type: "Incident",
    subject: "Outlook not syncing calendar",
    category: "Email",
    subcategory: "Outlook",
    status: "Resolved",
    priority: "Medium",
    impact: "Single user",
    urgency: "Medium",
    channel: "Email",
    createdAt: "2026-12-08T08:45:00",
    updatedAt: "2026-12-10T15:15:00",
    slaDue: "2026-12-10T17:00:00",
    assignee: "Alex Chen",
    assignmentGroup: "End User Support",
    device: "Dell Latitude 7440 · LT-0391",
    description:
      "Meetings accepted on my phone don't appear in Outlook on my laptop. Calendar shows 'Last updated 3 days ago'.",
    attachments: ["outlook-sync-status.png"],
    comments: [
      { author: "System", role: "system", time: "2026-12-08T08:45:00", text: "Ticket created from email to it-help." },
      { author: "Alex Chen", role: "agent", time: "2026-12-08T13:10:00", text: "Your Outlook profile's offline cache was corrupted. I've rebuilt the OST file remotely; it may take an hour to resync." },
      { author: "requester", role: "user", time: "2026-12-09T09:00:00", text: "Calendar is up to date now, thanks!" },
      { author: "Alex Chen", role: "agent", time: "2026-12-10T15:15:00", text: "Great, marking this as resolved. Reply within 7 days to reopen." },
    ],
  },
];

export const ARTICLES = [
  { title: "How to connect to the company VPN", category: "Network", read: "3 min" },
  { title: "Reset your password and set up MFA", category: "Accounts", read: "2 min" },
  { title: "Set up email on your phone", category: "Email", read: "4 min" },
  { title: "Fix common Wi-Fi problems in the office", category: "Network", read: "3 min" },
  { title: "Request access to a shared drive", category: "Access", read: "2 min" },
  { title: "Connect to meeting room displays", category: "Hardware", read: "3 min" },
];
