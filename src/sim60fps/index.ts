import {
  mount60FpsSim,
  refreshActive60FpsLang,
  unmountActive60FpsSim,
} from './engine';
import { SIM_LESSON_1 } from './lesson1';
import { SIM_LESSON_2 } from './lesson2';
import { SIM_LESSON_3 } from './lesson3';
import { SIM_LESSON_4 } from './lesson4';
import { SIM_LESSON_5 } from './lesson5';
import { SIM_LESSON_6 } from './lesson6';
import { SIM_LESSON_7 } from './lesson7';
import { SIM_LESSON_8 } from './lesson8';
import { SIM_LESSON_9 } from './lesson9';
import { SIM_LESSON_10 } from './lesson10';
import { SIM_LESSON_11 } from './lesson11';
import { SIM_LESSON_12 } from './lesson12';
import { SIM_LESSON_13 } from './lesson13';
import { SIM_LESSON_14 } from './lesson14';
import { SIM_LESSON_15 } from './lesson15';
import { SIM_LESSON_16 } from './lesson16';
import { MountHostCallbacks, SimLessonModule } from './types';

export const SIM_60FPS_REGISTRY: Record<string, SimLessonModule> = {
  // Chapter 1 (Lessons 1-5)
  dna_replication: SIM_LESSON_1,
  transcription_translation: SIM_LESSON_2,
  operon_lac: SIM_LESSON_3,
  gene_mutation: SIM_LESSON_4,
  chromosomal_mutation: SIM_LESSON_5,
  // Chapter 2 (Lessons 6-10)
  mendel_laws: SIM_LESSON_6,
  gene_interaction: SIM_LESSON_7,
  linkage_crossing_over: SIM_LESSON_8,
  sex_linked: SIM_LESSON_9,
  extranuclear: SIM_LESSON_10,
  // Chapter 3 (Lessons 11-12)
  gene_tech_process: SIM_LESSON_11,
  gene_tech_apps: SIM_LESSON_12,
  // Chapter 4 (Lessons 13-16)
  ecosystem_structure: SIM_LESSON_13,
  energy_flow: SIM_LESSON_14,
  biogeochemical: SIM_LESSON_15,
  restoration_conservation: SIM_LESSON_16,
};

window.SIM_60FPS_LESSONS = SIM_60FPS_REGISTRY;

window.SIM_60FPS_MOUNT = (simType: string, callbacks: MountHostCallbacks) => {
  const mod = SIM_60FPS_REGISTRY[simType];
  if (!mod) return;
  mount60FpsSim(mod, callbacks);
};

window.SIM_60FPS_UNMOUNT = () => {
  unmountActive60FpsSim();
};

window.SIM_60FPS_REFRESH_LANG = () => {
  refreshActive60FpsLang();
};
