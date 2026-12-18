# FermentKit — Good Things Bubble

Dosa batter that did not rise. Curd that stayed milk. A pickle jar you
opened a week too late. Fermentation failures are almost never about the
recipe — they are about time and temperature. FermentKit watches both.

**Live:** https://abhiramunni.github.io/fermentkit/

Free, no signup, no backend. Everything is saved only in your browser's
local storage, so your shelf is still there when you check the jar at
midnight.

## The pantry shelf

- **My shelf** — every ferment you start gets a jar card with a live
  clock, a fill level showing progress through its ideal window, and a
  plain status: Brewing, Taste now, or Ready. Seed jars (dosa batter,
  curd, mango pickle, kombucha) show how it works; remove them in one tap.
- **Kitchen temperature** — one slider (16–38°C) adjusts every clock in
  the app. Fermentation roughly doubles in speed per 10°C, so a cold
  December kitchen and a hot April one correctly get different windows.
- **Start a ferment** — 14 presets with ready-signs and honest notes:
  idli/dosa batter, curd, appam batter, pazhamkanji, mango and lemon
  pickle, sauerkraut, kimchi, fermented hot sauce, kombucha, milk kefir,
  ginger bug, sourdough starter and fruit-scrap vinegar. Or add a jar you
  already started and say how long ago.
- **Salt maths** — vegetables plus water, weighed together, salt as a
  percentage of the total (the way it should be done). Grams, teaspoons
  and tablespoons, with everyday strengths: kraut and kimchi ~2%, mixed
  pickles 2.5–3%, chilli ferments 3.5%.
- **Is it safe?** — tap what you see or smell (fuzzy mould, pink slime,
  kahm yeast, bubbles, cloudy brine…) and get a straight answer. The
  golden rule is printed where it belongs: when in doubt, throw it out.
- **Taste log** — sourness and fizz scores plus a note, so next batch you
  know whether to stop a day earlier.
- **Starter kit** — eight genuinely useful items with typical Indian
  prices (₹2,672 all-in), tick off what you own, see what is left to spend.
- **Guides** — clean-not-sterile, temperature as the real timer, staying
  under the brine, tasting early, the fridge as pause button, and when to
  throw a jar away.

Plus: copy-my-shelf summary, remove-samples, two-tap erase-all, a
three-step tour, and a cinematic bubble intro (tap to skip, quick on
return visits).

## Design

Warm editorial pantry: ivory paper, espresso ink, bronze/amber/terracotta,
Fraunces + Inter, AI-generated food photography with a slow Ken Burns
drift, animated bubbles in every jar. Layout is a pantry shelf — a dark
wood rail and jar cards on a plank — deliberately unlike a dashboard.

## Tech

One self-contained `index.html`, no build step, no dependencies beyond
Google Fonts. State in `localStorage` under `fermentkit-v1`. The two
photos are separate `.webp` files so the page stays light.

## QA

`qa-test.js` runs 64 headless jsdom assertions against the real page:
salt maths (1,000 g at 2.5% → 25.6 g), temperature factors (×2 per 10°C
colder, clamped), jar status stages, safety verdicts, kit totals
(₹2,672 / ₹1,474 left), add/start/log/toggle/remove flows, HTML escaping
and localStorage persistence. `node --check` clean, zero uncaught errors.

## A note on times

FermentKit's windows are guides, not guarantees. Your nose and tongue are
the final judges — taste from the start of the window, and refrigerate
once the flavour is right.
Built as one HTML file — open it anywhere, it just works.
Works offline after first load, except the web fonts.
Your data never leaves your browser.
Taste early, taste often — the timer only says when to start.
Made for home kitchens, from batter to vinegar.
