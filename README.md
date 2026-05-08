# Mass Mailer

A Node.js application for sending mass emails using Gmail API.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Set up OAuth credentials:
   - Follow the Gmail API quickstart guide to obtain `oauth.json`.
   - Run `node auth.js` to authenticate and generate `token.json`.

## Usage

Run the mailer script:
```
node mailer.js
```

## Files

- `auth.js`: Handles OAuth authentication.
- `mailer.js`: Main script for sending emails.
- `package.json`: Project dependencies.

## Note

Sensitive files like `token.json` and `oauth.json` are ignored by Git for security.