import { describe, expect, it } from 'vitest';
import { renderModeControl, renderVisualizerCanvas } from './player-ui';

describe('mini player presentation', () => {
  it('renders compact repeat and shuffle controls with accessible pressed states', () => {
    expect(renderModeControl('Repeat', true)).toContain('aria-label="Repeat"');
    expect(renderModeControl('Repeat', true)).toContain('aria-pressed="true"');
    expect(renderModeControl('Shuffle', false)).toContain('aria-label="Shuffle"');
    expect(renderModeControl('Shuffle', false)).toContain('aria-pressed="false"');
  });

  it('renders the selected effect for mini and expanded canvases only when enabled', () => {
    expect(renderVisualizerCanvas('mini', 'off')).toBe('');
    expect(renderVisualizerCanvas('mini', 'wave')).toContain('mini-visualizer');
    expect(renderVisualizerCanvas('mini', 'wave')).toContain('Wave audio visualization');
    expect(renderVisualizerCanvas('expanded', 'bars')).toContain('expanded-visualizer');
    expect(renderVisualizerCanvas('expanded', 'bars')).toContain('Bars audio visualization');
  });

});
