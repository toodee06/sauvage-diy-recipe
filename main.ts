import { mkdirSync, writeFileSync } from 'node:fs';

const recipe = `Sauvage-inspired home blend (original, not the commercial formula). Makes 30 ml at ~15% concentration.
Materials (perfumer's alcohol 96%, essential oils, ambroxan powder, amber glass bottle, pipettes):
Top: bergamot oil 1.8 ml. Heart: lavender 1.2 ml, Sichuan pepper 0.3 ml, star anise 0.15 ml. Base: ambroxan 0.9 g dissolved in 3 ml warm alcohol, vanilla absolute 0.3 ml.
Method: dissolve ambroxan first. Add base, then heart, then bergamot last so the citrus stays bright. Top up to 30 ml with alcohol, cap, shake gently.
Maceration: rest 14 days in a dark cupboard, shake daily; the pepper softens by day 7 and the ambroxan blooms after day 10.
Safety: patch-test on the inner elbow and wait 24 h; alcohol is flammable, blend away from flames with ventilation; store upright, cool and dark, away from children. If it smells sharp, rest another week before judging.`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', recipe);
