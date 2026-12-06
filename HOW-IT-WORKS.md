# How the site works (plain English)

You don't need to know how to code to explain this project. Here's what each part does, and what to say if someone asks.

## The big picture

The whole site is **one file**, `index.html`. It has three kinds of code inside:

| Part | What it is | Think of it as |
|---|---|---|
| **HTML** | The content: headings, buttons, questions | The skeleton |
| **CSS** | The look: colors, fonts, layout, phone vs. computer | The clothes |
| **JavaScript** | The behavior: what happens when you tap something | The brain |

There's **no server and no database**. Everything runs inside the visitor's browser. That keeps it free, fast and private.

**GitHub Pages** hosts it. When a new version is pushed to GitHub, the site updates by itself in about a minute.

## 1. The checker: how it picks "likely causes"

It's a **scoring system**, not AI.

1. Every answer you tap is an "input". For example, *eats very fast* or *within 30 minutes of eating*.
2. There's a list of about 13 possible causes, like *ate too fast*, *hairballs*, *empty stomach* or *swallowed an object*.
3. Each cause has rules that give it points. For example, **Ate too fast** gets:
   - +3 if it happened within 30 minutes of eating
   - +3 if it looks like undigested food
   - +3 if the cat eats very fast
   - +2 if the cat eats 1 or 2 big meals
4. The site adds up the points, sorts the causes from highest to lowest, and shows the top ones with a bar. A full bar is a "Strong match".
5. This runs again **every time you tap an answer**, so results update live.

**Age and breed** add points too:
- **Kittens** get more points for worms, food changes and swallowed objects.
- **Seniors (10+)** get more points for kidney, thyroid and gut disease. Repeated vomiting in a senior also shows the red alert.
- **Long-haired breeds** (Persian, Maine Coon, Ragdoll and others) get more points for hairballs. Sphynx cats are hairless, so hairballs drop out.
- **Siamese-type breeds** (Siamese, Oriental, Balinese) get more points for sensitive stomachs and IBD.

**Interview line:** *"It's a rule-based scoring system. Each answer adds weighted points to possible causes, then it ranks them. I chose rules over AI so the results are predictable and explainable."*

## 2. Red-flag alerts

Separate from the scores, there's a list of **danger checks**. If any one is true (blood, 3+ times in 24 hours, a lily in the house, string, not eating), a red **Call a vet now** box appears. A single danger sign is enough, no matter what the scores say.

## 3. The plant checker

The site has a built-in list of about 55 common house plants. Each one is marked **dangerous**, **toxic** or **non-toxic**, based on the ASPCA list. When you type a plant, it matches your words against each plant's names and nicknames. For example, "devil's ivy" finds **Pothos**.

## 4. The vomit log

- When you save an episode, it's stored with the browser's **localStorage**, a small storage space every browser gives each website. It stays after you close the page, but only on that device and browser.
- The **chart** counts episodes per week for the last 12 weeks and draws a bar for each.
- The **"getting more frequent" warning** compares this week with the usual:
  - 3+ in 24 hours → red alert
  - 3+ this week, and at least double the usual weekly rate → orange warning
  - 4+ in the last 30 days → "worth a vet check"

**Interview line:** *"The log is stored locally for privacy, so no account is needed. The trend alert compares the last 7 days with the average of the previous 8 weeks."*

## 5. The vet report PDF

When you tap **Download PDF**, the site loads a free tool called **jsPDF** and draws the report: summary numbers, the weekly chart, every episode, and your checker answers. Then it downloads the file. It all happens in the browser, so nothing is uploaded.

## 6. Find a vet

The site doesn't keep a list of vets. It builds a **link to Google Maps or Apple Maps** with a search like "emergency vet near 94110". If you tap **Use my location**, the browser asks permission and the link uses your coordinates instead.

## 7. Phone vs. computer

CSS **media queries** change the layout on small screens. Two columns become one, and the cat picture moves next to the title.

## Questions you might get

| Question | Honest answer |
|---|---|
| Did you write the code? | "I designed it and directed the features. I built it with an AI assistant, which wrote most of the code. I tested it, found bugs (like the Start over button not working), and had them fixed." |
| Why no database? | "Privacy and cost. Health logs stay on the user's device, and hosting is free." |
| What would you add next? | "Support for more than one cat, syncing across devices, and reminders." |
| What was hard? | "Deciding which signs are urgent, and wording medical info so it's helpful without pretending to be a vet." |
