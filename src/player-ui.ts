export type VisualizerMode = 'off' | 'wave' | 'bars';

export function renderModeControl(label: 'Repeat' | 'Shuffle', active: boolean): string {
  return `<button type="button" class="mode-control" data-action="toggle-${label.toLowerCase()}" aria-label="${label}" aria-pressed="${active}">${label}</button>`;
}

export function renderVisualizerCanvas(layout: 'expanded' | 'mini', mode: VisualizerMode): string {
  if (mode === 'off') {
    return '';
  }
  const effect = mode === 'wave' ? 'Wave' : 'Bars';
  return `<canvas class="visualizer-canvas ${layout}-visualizer" data-visualizer="${layout}" aria-label="${effect} audio visualization"></canvas>`;
}
