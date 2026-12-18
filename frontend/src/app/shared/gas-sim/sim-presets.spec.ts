/// <reference types="node" />
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SIM_HELPERS, SIM_PRESETS, experimentControls } from './sim-presets';

// The panel rules (design_notes.md, section 4.3) and the presets' places in the pages.
describe('simulation presets', () => {
    const presets = Object.entries(SIM_PRESETS);

    it.each(presets)('%s is keyed by its own id and sets every helper flag explicitly', (key, p) => {
        expect(p.id).toBe(key);
        expect(Object.keys(p.show).sort()).toEqual([...SIM_HELPERS].sort());
    });

    it.each(presets.filter(([, p]) => !p.free))('%s has at most three controls that change the experiment, and a gate with its hint', (_, p) => {
        expect(experimentControls(p).length).toBeLessThanOrEqual(3);
        expect(p.gate).toBeTypeOf('function');
        expect(p.gateHint?.trim()).toBeTruthy();
    });

    it.each(presets.filter(([, p]) => p.free))('%s (free) has no gate', (_, p) => {
        expect(p.gate).toBeUndefined();
    });

    it.each(presets)('%s sits on the page it names', (key, p) => {
        const [path, query] = p.page.split('?');
        const route = path.split('/').pop()!;
        const template = readFileSync(join(process.cwd(), 'src/app/features/learning_features', route, `${route}.html`), 'utf8');
        const page = new URLSearchParams(query).get('page');
        const block = template.split(/@if \(page\(\) === (\d)\) \{/);
        const index = block.findIndex((part, i) => i % 2 === 1 && part === page);
        expect(index).toBeGreaterThan(0);
        expect(block[index + 1]).toContain(`presetId="${key}"`);
    });

    it.each(presets.filter(([, p]) => p.free))('%s (free) has no helper switches: its helpers are fixed on or off', (_, p) => {
        expect(p.controls.filter(c => c.kind === 'switch')).toEqual([]);
    });

    it('offers helpers only as switches, never hidden in the start values of another embed (free embeds excepted)', () => {
        for (const [, p] of presets.filter(([, p]) => !p.free)) {
            const switches = p.controls.filter(c => c.kind === 'switch').map(c => (c as { show: string }).show);
            for (const helper of SIM_HELPERS) if (p.show[helper]) expect(switches).toContain(helper);
        }
    });
});
