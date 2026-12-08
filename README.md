# PurrTriage 🐱

[![tests](https://github.com/yuki-suhr/cat-vomit-checker/actions/workflows/test.yml/badge.svg)](https://github.com/yuki-suhr/cat-vomit-checker/actions/workflows/test.yml)

**PurrTriage** helps you answer "Why is my cat throwing up?"

**Live site: https://yuki-suhr.github.io/cat-vomit-checker/**

A free, one-page website that helps cat owners figure out why their cat threw up, keep track of how often it happens, and know when it's time to see a vet.

![The checker: answer questions and see likely causes](docs/screenshots/checker.jpg)

## Why I built it

My cat throws up sometimes, and I never really knew why. I used to write it down in my phone's notes, but I have so many notes that I'd lose track of it. Some months she throws up a lot, maybe because she isn't eating enough, and I'd get worried but couldn't remember how often it had happened.

I wanted one place to:
- understand what might be causing it,
- log every time it happens, and
- notice when it suddenly gets more frequent, so I can take her to the vet with real dates.

## What it does

| Feature | What it does |
|---|---|
| **Checker** | Answer questions about your cat's age and breed, what the vomit looked like, food (kibble, wet, both), human food, water, eating speed, coat and symptoms. Likely causes are ranked live with tips. |
| **House plant check** | Type your plants and see which are toxic to cats, based on the ASPCA plant list. Lilies and other dangerous plants trigger an alert. |
| **Red-flag alerts** | A red "call a vet now" box appears for urgent signs like blood, repeated vomiting, lethargy or swallowed string. |
| **Vomit guide** | The 3 most common types first, with "See all" for the rest. Picture cards for each type (hairball, foam, bile, undigested food, blood and more) with what it usually means and how worried to be. |
| **Vomit log** | Log each episode in seconds. See counts, a 12-week chart, and a warning when it's getting more frequent than usual. |
| **Vet report** | Download a PDF of the log, chart and answers to show your vet. |
| **Find a vet** | Search for emergency vets near you on Google or Apple Maps, plus US poison hotline numbers. |
| **3 languages** | English, 한국어 (Korean) and Español (Spanish). |
| **Feedback** | A button that opens a short feedback form. |

| Vomit guide | Vomit log |
|---|---|
| ![Vomit guide](docs/screenshots/guide.jpg) | ![Vomit log with chart](docs/screenshots/log.jpg) |

| Find a vet | On a phone |
|---|---|
| ![Find a vet](docs/screenshots/vet.jpg) | ![Phone view](docs/screenshots/mobile.jpg) |

*Screenshots use example log data.*

## How it's built

Plain HTML, CSS and JavaScript in one file (`index.html`). There's no server and no sign-up. The log is saved in the visitor's own browser, so nobody else can see it. It's hosted for free on GitHub Pages.

Automated tests (`tests/site.test.js`) check the vet alerts, the cause ranking, the plant check, and the Start over and Undo buttons on every push. Run them with `npm install && npm test`.

Want the details in plain English? See **[HOW-IT-WORKS.md](HOW-IT-WORKS.md)**.

## Built with AI

I built this with Claude, an AI assistant, as a personal project. I came up with the idea and the features, tested it with my own cat's situation, and decided what to change. The AI wrote most of the code.

## Disclaimer

**This is not a vet.** It gives general information only and can't diagnose your cat. If you're worried, call your vet. ASPCA Animal Poison Control (US): (888) 426-4435.

## Feedback

Tried it? [Leave feedback here](https://github.com/yuki-suhr/cat-vomit-checker/issues/new?template=feedback.yml).

## License

Code is under the [MIT License](LICENSE). The crying-cat image (`cat.jpg`) is a popular internet meme and isn't covered by this license.
