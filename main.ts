// Entrypoint for the make.fun luxury vanilla-coffee room scent bounty:
// writes the recipe to /output/entry.txt (gate: 1-800 characters).
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after a local run: the first draft was 837 bytes, over the
// 800-character gate. Trimming the title line and step wording keeps
// every quantity, the butter finish and the safety note intact.
const text = `Velvet Vanilla-Coffee Room Scent
You need: 500 ml water; 30 g coarse dark-roast coffee grounds; 1 vanilla pod, split lengthwise; 1 tbsp dark brown sugar; 1 tsp cocoa powder; 1/2 cinnamon stick; 1 strip orange peel (5 cm, no pith); a pinch of salt; 5 g butter.
1. Put all but the butter in a small pan; bring just to a simmer.
2. Lowest heat, lid ajar, simmer gently 20 minutes; never boil.
3. Stir in the butter, remove from heat, stand 5 minutes.
4. Strain into a heatproof bowl in the room; refresh with 100 ml hot water as it cools.
Scent: warm espresso softened by creamy vanilla and cocoa, brown-sugar caramel beneath, a whisper of cinnamon and bright orange at the edge — a quiet hotel lounge. Room scent only, never on skin; no solvents.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text.trim() + "\n");
