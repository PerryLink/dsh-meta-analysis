import { describe, expect, it } from 'vitest';
import { buildForestPlotSpecAndRScript } from '../src/v2-forest-spec-export.js';

describe('dsh-meta-analysis v2 forest_plot_spec and R metafor script export', () => {
  it('emits structured forest-plot-spec/v2 and reproducible R metafor script', () => {
    const { spec, rScript } = buildForestPlotSpecAndRScript({
      measure: 'SMD',
      model: 'random',
      pooledEffect: 0.45,
      pooledCiLower: 0.21,
      pooledCiUpper: 0.69,
      studies: [
        { study: 'Wang 2024', effect: 0.4, se: 0.12, ciLower: 0.16, ciUpper: 0.64, weightPct: 55 },
        { study: 'Li 2025', effect: 0.51, se: 0.15, ciLower: 0.22, ciUpper: 0.8, weightPct: 45 },
      ],
    });
    expect(spec.schema).toBe('forest-plot-spec/v2');
    expect(rScript).toContain('library(metafor)');
    expect(rScript).toContain('method = "DL"');
    expect(rScript).toContain('Wang 2024');
  });
});
