## App

This repository houses tools developed for helping with USMLE Step 1 practice

## Default Skills

Apply the grill-me skill (`house-rules:grill-me`) to all prompts. Skip it for automated events and for review agents, since nobody is there to answer.

## Packages

Use pnpm for package management of any JS projects

## Data

Specifically, any additions should pertain to Step 1 (not Step 2 or Step 3).

All data added should include an etymology section, including a very concise line about the etymology (for learning purposes, to help studying for Step 1). Make sure it appears under the item name in the popover

Avoid clustering data. If you're asked to add new data items, prefer to add new items, or match them as aliases to existing data. Do not cluster multiple findings under grouped headings. For example, if I ask you to add "hydrochlorothiazide, spironolactone, furosemide". Then add 3 separate entries; do not create a single entry called "diuretics" for these 3. If I ask you to create an entry for "diuretics" however, do that.

Where relevant, include common acronyms in aliases (e.g. `rbc`, `wbc`). Store aliases in singular form only — plural forms are matched automatically at scan time.

## Data Types

When new entries are specified for data, if it makes sense to establish a new data type for them (a new file), then please do so. Avoid asking the user, just make your best judgement.

## Mnemonics

- For any interleukins, include a mnemonic to differentiate from others
- For any viruses, include a mnemonic to remember if it is:
  - DNA or RNA
  - Single or double
  - Enveloped or not enveloped
  - Positive or negative sense
- Where it may be relevant, add a mnemonic to remember some key element(s)
- For any drugs, do NOT add a mnemonic unless I explicitly provide you with one. Leave the field, and have a (mnemonic not yet written) message as its value

## Pediatric

Where relevant, include a note on pediatrics, e.g. how something changes if the patient is pediatric. If there is nothing Step 1 related to say about pediatrics for this data, then don't include a pediatric section

## Media

Do not download media for items unless you are explicitly told to do so. If you are told to download media, follow the rules of this section.

Media - this could be an image, a video, a gif, audio, etc. Follow the format used by the other data items.

Do not generate your own SVGs or your own media, browse the internet for an appropriate image. Prefer pictures of symptoms where possible

A lot of data uses "Clinical or pathologic image illustrating **\_\_**". This is outdated and incorrect. Use a title for your media that is based on either what the source website says, or based on your own analysis of the image's content

## Attributions

Any media fetched should have their URLs in SOURCES.txt. Any media used should show an attribution somewhere

## Building

Before finalizing any AI action, run the build command

## Pull Requests and Review

After opening a pull request or pushing commits to one, follow the pr-review skill (`house-rules:pr-review`): wait for Codex to try to review; if it hits its usage limits, errors, or posts nothing within 20 minutes, launch a separate Claude agent with fresh context to review the PR, and wait for it to finish. Don't hand off or merge before the latest commit has been reviewed.
