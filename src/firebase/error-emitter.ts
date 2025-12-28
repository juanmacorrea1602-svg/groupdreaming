
import { EventEmitter } from 'events';

// A simple event emitter to globally handle specific errors, like Firestore permission errors.
export const errorEmitter = new EventEmitter();
