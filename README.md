# IT Service Desk

Demo IT self-service portal built with React + Vite, with the Yellow.ai chat widget embedded.

- **Login** (mock: any email/password), **Home**, **My Tickets**, **Ticket detail**, **Knowledge Base**
- **Bot payload**: signed-in user's email/name, page, visited URLs, last search, and every detail of the open ticket (comments included)
- **Knowledge search**: the search bar asks the bot on a hidden thread and streams the answer into a card; "Continue in chat" opens the same conversation

## Run

```bash
npm install
npm run dev
```

The widget loads the **staging** build by default, because knowledge search needs `ChatWidget.send/prewarm/on`, which prod does not have yet. Set `VITE_YM_WIDGET_CHANNEL=prod` to use the released build.
