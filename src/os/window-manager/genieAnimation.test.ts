import { describe, expect, it } from 'vitest';
import { computeGenieFrame } from './genieAnimation';

describe('computeGenieFrame', () => {
  const targets = {
    winX: 300,
    winY: 120,
    winW: 800,
    winH: 540,
    dockCenterX: 600,
    dockCenterY: 860,
  };

  it('returns resting unclipped frame at progress 0', () => {
    const frame = computeGenieFrame(0, targets, 'genie');
    expect(frame.clipPath).toBe('none');
    expect(frame.opacity).toBe(1);
    expect(frame.transform).toContain('scale(1, 1)');
  });

  it('produces a curved polygon funnel aimed at Dock icon mid-animation', () => {
    const frame = computeGenieFrame(0.5, targets, 'genie');
    expect(frame.clipPath.startsWith('polygon(')).toBe(true);
    expect(frame.opacity).toBe(1);
    expect(frame.transformOrigin).toContain('300.0px 100%');
  });

  it('fades cleanly into Dock icon at progress 1', () => {
    const frame = computeGenieFrame(1, targets, 'genie');
    expect(frame.opacity).toBe(0);
    expect(frame.transform).toContain('scale(0.360, 0.080)');
  });

  it('supports linear scale mode when configured', () => {
    const frame = computeGenieFrame(0.5, targets, 'scale');
    expect(frame.clipPath).toBe('none');
    expect(frame.transformOrigin).toBe('center center');
  });
});
