# Ita-Tees — Wear your fandom out loud.

An IS117 student brand project for anime fans and gift buyers: a white T-shirt concept with original simplified Unit-01 blueprint artwork, a mechanical SVG wordmark, and a postmodernist purple/lime identity.

**Status:** BRAND-001 completed, checked and [merged through pull request #2](https://github.com/aka223-ui/is117-brand-studio-1/pull/2). The learner reviewed the learning summary and approved keeping and merging the revised work. This unofficial Evangelion-inspired classroom concept is not affiliated with or endorsed by the franchise and is not for sale.

**Research / project record:** [Ita-Tees research](https://aka223-ui.github.io/is117-brand-studio-1/research.html).

**Live website:** [Ita-Tees](https://aka223-ui.github.io/is117-brand-studio-1/)

**Live style guide:** [Ita-Tees identity guide](https://aka223-ui.github.io/is117-brand-studio-1/styleguide.html)

[Successful initial deployment](https://github.com/aka223-ui/is117-brand-studio-1/actions/runs/41760253499). Storefront, guide and artwork verified accessible.

- Storefront: `public/index.html`
- Live style guide: `public/styleguide.html` (same CSS tokens and logo)
- Design comparison: `public/explorations/compare.html`
- Decisions/checks: [SPEC.md](SPEC.md)
- AI-drafted learning summary: [LEARNING.md](LEARNING.md)
- Task: [BRAND-001 / issue #1](https://github.com/aka223-ui/is117-brand-studio-1/issues/1)

The free gift checklist applies reciprocity; the itasha-inspired story applies unity. The demo bag supports size selection and temporary items, without checkout. Prepared checks passed, including 7 server and 10 browser tests; lint and browser tests passed again after the artwork revision. Learner observations are recorded separately from automated checks.

## Plan checkpoint — November 17, 2026

[Plan in the same published record](https://aka223-ui.github.io/is117-brand-studio-1/research.html#plan) · [SPEC Plan](SPEC.md#2-plan--plan-001--november-17-2026) · [Issue #5](https://github.com/aka223-ui/is117-brand-studio-1/issues/5).

The learner selected explanation-first for unfamiliar buyers. The plan compares two flows and specifies five stories, simulated checkout and local SQLite save/reopen checks. This is a documentation checkpoint: checkout/SQLite implementation and today's classmate review are pending. The current public prototype is a temporary demo bag, not a working SQLite shop.

## Build A/B

- [Build A/B project record](https://aka223-ui.github.io/is117-brand-studio-1/research.html#build-ab)
- [A — artwork first](https://aka223-ui.github.io/is117-brand-studio-1/build.html?v=a)
- [B — explanation first](https://aka223-ui.github.io/is117-brand-studio-1/build.html?v=b)

Clone this repository, use Node.js 22.16+ or 24+, and run `npm ci` and `npm run preview`. Open `http://127.0.0.1:5173/build.html?v=a` or `http://127.0.0.1:5173/build.html?v=b`. Both versions live in `public/build.html`, `public/checkout.js`, and `public/checkout.css`. They use browser storage; their demo orders belong to that browser and site. Use made-up addresses ending in `.test`.

For checks, run `npm run setup:browser` once and then `npm run check`. The existing Check and publish workflow deploys `public/` to GitHub Pages after checks pass.

In a local browser, both builds displayed $56.00 for two medium tees and $28.00 for one. Both blocked incomplete or invalid entries without saving an order. After reloading, history retained A's reference `ITA-E9F94359-90CF` and B's `ITA-B6848A28-AC21`, each for $56.00. B is the provisional launch choice because it gives unfamiliar gift buyers the artwork context sooner. The classmate's observations and [reviewer retry](https://github.com/aka223-ui/is117-brand-studio-1/issues/3#issuecomment-7397411001) are pending.

## Original studio setup and instructions

## Start here

1. Open [this template on GitHub](https://github.com/kaw393939/is117-brand-studio), select **Use this template → Create a new repository**, and create a **public** repository in your own account. Wait until the new repository shows its README before cloning. A template copy does not copy the instructor's issues.
2. In your terminal, replace both placeholders with your account and new repository name:

   ```sh
   git clone git@github.com:USERNAME/REPOSITORY.git
   cd REPOSITORY
   ```

3. Select this cloned folder as the chat's local project in ChatGPT desktop/Codex, or another AI agent that can **read and edit local files and run terminal commands**. Have the agent report its current folder and Git remote before installing anything. A browser-only conversation cannot do the whole exercise. VS Code is optional; an editor extension or separate agent CLI is not required. Start one chat with:

   > Read AGENTS.md and SPEC.md. Help me get this running, then guide me through the brand studio one decision at a time.

4. Let the agent check Node.js **22.16+ on the 22 LTS line (recommended), or 24+**, and npm, run `npm ci` and `npm run check`, and help with any setup errors before you change the starter.
5. Return to the terminal you used to clone, still inside your repository, and run:

   ```sh
   npm run dev
   ```

   Open the address printed by the server in your browser (normally `http://127.0.0.1:5173`). Leave this terminal running while you work. The agent can edit files and run checks in its separate project terminal.

Save an HTML, CSS, JavaScript, or asset file under `public/` to refresh the local browser automatically; unsaved edits do not appear. A refresh resets the temporary demo bag. `npm start` is an alias for this same development mode. Press **Ctrl+C** in the terminal running the server to stop it. To switch to a plain preview, stop the server first, then use `npm run preview` and reopen its printed address. Refresh the browser yourself after saving. These commands serve your local files; publishing to GitHub Pages is a later step.

**First success checkpoint:** you can see the neutral white T-shirt page, choose a size, and add it to the demo bag. Tell the agent what you actually see. The bag is a demonstration; it does not take payments, persist between visits, or place orders.

If a command fails, paste the real error into the same chat. If the port is in use, let the agent help you stop your earlier preview or use `PORT=5175 npm run dev`, then open its printed address. You can ask for a hint, an example, or a small recommendation at any time. You do not need to know the branding vocabulary first.

**Returning later:** reopen the same local clone and chat. Have the agent read SPEC.md and LEARNING.md to resume the next step. Check the server terminal first; if it is still running, use its printed address. Otherwise run `npm run dev` from your repository again, reusing any chosen `PORT` prefix. You normally do not need to clone or install dependencies again.

## Work one decision at a time

The agent follows **Try → Decide → Build → Check → Keep**. It asks one small, meaningful question and waits for your answer. It should never invent your response or quietly choose your brand.

You can adopt an AI suggestion. At the important choices, explain why it helps your visitor; “yes” alone does not show that connection. Ask for a hint if you are stuck.

1. **Try the baseline.** Agree on the first feature, `BRAND-001`: first branded storefront and live style guide. Then have the agent open its issue and feature branch in **your repository**, before saving decisions or previews.
2. **Decide who and why.** Make two tiny audience/persona cards: a primary need to guide the page and one contrasting secondary need to check it. Then make an early brief: name, promise, one primary brand archetype, and three voice traits. These are hypotheses to revisit, not customer research. An archetype describes the brand's character, not a customer type.
3. **Compare two small previews.** See a modernist and a postmodernist hero using the **same product, headline, supporting copy, and action**. Each cites real design references and explains its visual decisions. Choose or adjust a direction before building the whole page.
4. **Build the chosen slice.** Develop an original SVG logo; a simple wordmark is enough. Show it at small size and in one color; the same SVG can serve each presentation if it works. Apply the selected identity to the storefront and live style guide, sharing CSS variables and assets. Plan two truthful, useful applications of Cialdini's persuasion principles; explain how one actual page element helps your visitor. Do not invent reviews, scarcity, credentials, or product facts.
5. **Check together.** The agent runs the prepared checks and reviews its work first, shows one actual check, and asks you to explain what it demonstrates. Then inspect the page in your own browser: describe the impression, try the keyboard, and look at a narrow/mobile view. Ask for help if something is unclear.
6. **Keep a change you understand.** Save agreed decisions and actual evidence in [SPEC.md](SPEC.md). Review the coach's short LEARNING.md summary for accuracy before it is committed or pushed. Then commit the checked change on its branch and review its pull request with the agent. Revise anything that misses the intended meaning. You decide when to keep and merge it into `main`; tell the agent your decision. No outside class reviewer is required.

You work at your own pace. There is no required class demonstration, quiz, separate reflection report, or extra bug-making task. The coach maintains the short learning record as you work. If you say “build it,” the agent can build the slice you have chosen; it still needs your reasons and browser observations before recording that evidence as complete.

## What is here

| File                                   | Purpose                                                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `public/index.html`                    | Working storefront; the first branding feature is still pending                                            |
| `public/styleguide.html`               | Live identity board using the storefront's shared styles and assets                                        |
| `public/studio.html`                   | Short studio overview, also [available online](https://kaw393939.github.io/is117-brand-studio/studio.html) |
| [SPEC.md](SPEC.md)                     | The concise record of your chosen decisions and evidence                                                   |
| [AGENTS.md](AGENTS.md)                 | Instructions for your AI coach                                                                             |
| [LEARNING.md](LEARNING.md)             | Brief AI-drafted conversation evidence for you to review; no full transcript or automatic grade            |
| [docs/reference.md](docs/reference.md) | Short explanations and source links to use when needed                                                     |

The README is the authoritative startup path. The online overview introduces the exercise; it does not replace your local project or chat.

## Prepared checks

`npm run check` runs formatting, HTML/CSS/JavaScript lint, server tests, and a real Chromium browser journey with Playwright and axe accessibility checks. Use `npm run format` to fix formatting, then check again. Fix lint problems in the source; keep the prepared rules. If Chromium is missing, the agent can explain and run `npm run setup:browser`, then retry. That command installs the browser dependency; it is not an additional tool choice.

Positive cases check intended behavior, such as adding a selected size. Negative cases check unsuitable input, such as trying to add without a size. These are different from test **levels**: unit checks focus on a small function, integration checks join parts, and end-to-end checks drive a user journey in a real browser.

Checks can find defects and some accessibility barriers. They do not verify that the page and guide express the same identity; compare their logo, typography, components, and voice in the browser. They cannot prove that your audience will value the brand, that a claim is true, or that every person can use the site. Your own browser observation adds evidence; it does not stand in for customer research.

After `BRAND-001`, choose **one** next cycle with less guidance: perhaps a useful brand story, a fit guide with supported information, or a richer demo bag. A real checkout would be a separate project decision.

## Publish when you keep the site

After you approve keeping the checked change and it is merged into `main`, you can publish it. Let the agent guide you through your repository's **Settings → Pages → Source → GitHub Actions**, then **Actions → Check and publish → Run workflow** on `main`. Open the deployment URL reported by that run. Later pushes to `main` publish automatically after checks pass. Until Pages is configured, the workflow checks the project and skips publishing successfully; first setup does not require deployment.

If Settings is missing or shows a 404, sign into the owning GitHub account in that browser. Terminal SSH authentication does not sign the browser in.
