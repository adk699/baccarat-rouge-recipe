import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const entry = `Baccarat Rouge 540 at home (30 ml, ~20% parfum). Weigh into a glass vial: Ambroxan 1.80 g, Iso E Super 1.20 g, Hedione 0.90 g, Ethyl Maltol 0.60 g, Cedarwood Atlas oil 0.45 g, Jasmine absolute (or Hedione HC) 0.30 g, Saffron tincture 10% 0.30 g, Evernyl 0.15 g, Ambrocenide 0.03 g. Top up with perfumer's alcohol to 30.0 g total. Warm the vial in a 40C water bath 10 minutes, shaking until the crystals dissolve. Macerate sealed, dark and cool, 4 weeks, shaking daily the first week; the cotton-candy amber rounds out in week 3. Rest 48 hours, then decant into a spray bottle. Wear 2 sprays on pulse points; it projects sweet saffron-jasmine first, then dry cedar-amber for 8+ hours. Patch-test first; keep away from flame.`;

if (entry.length > 1000) {
  throw new Error("entry exceeds 1000 characters");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, entry + "\n", "utf8");
