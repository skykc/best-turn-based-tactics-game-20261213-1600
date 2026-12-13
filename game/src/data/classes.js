// The full roster: 24 classes, merged from the four roster pages.
import { CLASSES_A } from './classes-a.js';
import { CLASSES_B } from './classes-b.js';
import { CLASSES_C } from './classes-c.js';
import { CLASSES_D } from './classes-d.js';
export const CLASSES = [...CLASSES_A, ...CLASSES_B, ...CLASSES_C, ...CLASSES_D];
export const CLASS_BY_ID = Object.fromEntries(CLASSES.map((c) => [c.id, c]));
