export interface SfxCue {
  id: string;
  file: string;
  frame: number;
  volume: number; // ~ -20 dB to -18 dB (0.10 - 0.16 linear)
}

export const SOUND_MAP: SfxCue[] = [
  { id: "hook-click", file: "sfx/soft_mouse_click.wav", frame: 10, volume: 0.15 },
  { id: "orb-pop", file: "sfx/crisp_ui_pop.wav", frame: 26, volume: 0.14 },
  { id: "s2-whoosh", file: "sfx/paper_whoosh.wav", frame: 88, volume: 0.14 },
  { id: "s2-pop1", file: "sfx/crisp_ui_pop.wav", frame: 135, volume: 0.13 },
  { id: "s2-pop2", file: "sfx/crisp_ui_pop.wav", frame: 165, volume: 0.13 },
  { id: "s3-whoosh", file: "sfx/paper_whoosh.wav", frame: 298, volume: 0.14 },
  { id: "s3-drop", file: "sfx/water_drop.wav", frame: 410, volume: 0.15 },
  { id: "s3-wipe", file: "sfx/paper_whoosh.wav", frame: 478, volume: 0.14 },
  { id: "s4-whoosh", file: "sfx/paper_whoosh.wav", frame: 778, volume: 0.14 },
  { id: "s4-clk1", file: "sfx/soft_mouse_click.wav", frame: 1020, volume: 0.14 },
  { id: "s4-clk2", file: "sfx/soft_mouse_click.wav", frame: 1080, volume: 0.14 },
  { id: "s4-clk3", file: "sfx/soft_mouse_click.wav", frame: 1140, volume: 0.14 },
  { id: "s5-swell", file: "sfx/deep_sub_swell.wav", frame: 1256, volume: 0.18 },
  { id: "s6-pop", file: "sfx/crisp_ui_pop.wav", frame: 1592, volume: 0.14 },
  { id: "s6-end-whoosh", file: "sfx/paper_whoosh.wav", frame: 1710, volume: 0.14 },
];
