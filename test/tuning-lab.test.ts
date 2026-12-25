// @vitest-environment jsdom
import { configValueAt, f, Persistence, resolveConfigSchema } from '@weasel-js/labkit';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../lab/tuning/App.js';
import { DEFAULT_TUNING, resolveTuning, TUNING_SCHEMA } from '../src/index.js';

describe('the tuning lab', () => {
  it('starts every control at its value in DEFAULT_TUNING', () => {
    const start = f.params(TUNING_SCHEMA, { defaults: DEFAULT_TUNING });
    expect(start.defaults()).toEqual(DEFAULT_TUNING);
    expect(Object.keys(resolveConfigSchema(start).group.children)).toEqual(
      Object.keys(TUNING_SCHEMA),
    );
  });

  it('opens a tuning stored before TUNING_SCHEMA was a ParamShape', async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    localStorage.setItem(
      'lk:magicsmoke-tuning-lab:value:lab:tuning',
      JSON.stringify({ jolt: { from: 0.9, amplitude: 6 }, fault: { baseRate: 1.25 } }),
    );
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    const lab = { storageKey: 'magicsmoke-tuning-lab', children: createElement(App) };
    await act(async () => root.render(createElement(Persistence, lab)));
    const tuning = resolveTuning({ jolt: { from: 0.9 }, fault: { baseRate: 1.25 } });
    expect(window.tuningLab?.overlay.tuning).toEqual(tuning);
    const sliders = [...host.querySelectorAll<HTMLInputElement>('input[type=range]')];
    const values = Object.entries(TUNING_SCHEMA).flatMap(([group, { params }]) =>
      Object.keys(params).map((key) => configValueAt(tuning, `${group}.${key}`)),
    );
    expect(sliders.slice(-values.length).map((s) => Number(s.value))).toEqual(values);
    act(() => root.unmount());
    vi.unstubAllGlobals();
  });
});
