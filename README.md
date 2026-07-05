# PromptGod

PromptGod is an AI prompt sanitizer Chrome extension that helps developers avoid leaking secrets into AI chatbots. It detects and masks API keys, passwords, tokens, private keys, connection strings, and other sensitive values before pasted content reaches supported AI websites.

All processing happens locally in the browser. PromptGod does not collect, transmit, sell, or share pasted content or detected secrets.

## What It Solves

Developers often paste code, `.env` files, logs, cloud configs, and database URLs into tools like ChatGPT, Gemini, Claude, and Copilot. Those snippets can accidentally include live API keys or credentials.

PromptGod intercepts pasted text and replaces detected secrets with partial redaction, for example:

```text
sk_live_51Nxxxxxxxxxxxxxxxx
sk_live_51N***************
```

The redaction preserves enough structure to keep JSON, YAML, logs, and config files readable while hiding the sensitive parts.

## Key Features

- Auto-mask on paste for supported AI chatbot inputs.
- 50+ built-in detection rules for OpenAI, AWS, GitHub, Stripe, Slack, JWTs, PEM private keys, database URLs, credit cards, and more.
- Smart entropy detection for unknown high-entropy secrets that do not match a known regex.
- Context-aware scanning for keys named with `_SECRET`, `_KEY`, `_TOKEN`, and similar patterns.
- Inline credential parsing for URLs like `user:password@host` and proxy auth strings.
- Partial redaction that keeps the original string length and file structure intact.
- Structure-safe line-by-line processing to avoid accidentally consuming surrounding JSON/YAML.
- False-positive filtering for git SHAs, UUIDs, repo URLs, K8s API groups, and other operational identifiers.
- Local Vault for reviewing sanitized secrets saved on the device.
- Manual sanitize button for scanning typed text on demand.
- Custom rules for project-specific secret formats.
- Performance-focused scanning with fast rejection for normal prose.

## Supported Sites

PromptGod supports major AI chat platforms, including:

- ChatGPT
- Gemini
- Claude
- Grok
- Microsoft Copilot
- Bing Chat
- Perplexity
- DeepSeek
- Poe
- HuggingFace Chat
- Mistral

## How It Works

PromptGod uses a local sanitizer pipeline:

1. Multiline rules detect PEM/RSA private key blocks.
2. Line-isolated regex rules detect known secret formats.
3. Inline credential parsing masks credentials embedded in URLs.
4. Context-aware checks inspect config-like lines for secret names.
5. Entropy analysis catches unknown high-entropy values.
6. False-positive filters preserve operational IDs and safe strings.

No server is involved in the detection process.

## Installation

1. Clone the extension repository:

```bash
git clone https://github.com/Skygazer1111/PromptGod.git
```

2. Open Chrome and go to `chrome://extensions`.
3. Enable Developer mode.
4. Click Load unpacked.
5. Select the `PromptGod` folder.
6. Visit a supported AI chat website and paste text containing a test API key to verify masking.

After updating the extension, reload it from `chrome://extensions` and hard-refresh any open chat tabs.

## Website

This repository contains the public website for PromptGod. It includes:

- `index.html` for the landing page.
- `privacy.html` for the Privacy Policy.
- `terms.html` for the Terms of Service.
- `style.css` for the shared responsive design.
- `particles.js` for the animated background.
- `site.js` for theme switching and navigation behavior.

The site includes a dark/light theme switcher, animated particles, extension branding, privacy-focused copy, and links to the extension repository.

## Privacy

PromptGod is designed around local-first privacy:

- Pasted content is processed locally in the browser.
- Detected secrets are not sent to any server.
- The extension does not use analytics, ads, tracking, or remote code.
- Custom rules, settings, and Vault history are stored locally with Chrome storage APIs.

Read the full privacy policy on the website in `privacy.html`.

## Terms

PromptGod is provided as-is. While it uses broad pattern coverage and entropy checks, no automated tool can guarantee detection of every possible secret. Users are still responsible for reviewing text before sharing it with third-party AI services.

Read the full terms in `terms.html`.

## Tech Stack

- Manifest V3 Chrome Extension
- Vanilla JavaScript
- HTML
- CSS
- No framework
- No build step

## Links

- Extension source: https://github.com/Skygazer1111/PromptGod
- Built by Priyan: https://portfolio-priyan.vercel.app/

## License

PromptGod is open-source software distributed under the MIT License.
