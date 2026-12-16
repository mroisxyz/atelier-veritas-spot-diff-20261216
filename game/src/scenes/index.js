// Scene registry ordering the six original plates along the escalating difficulty ladder.

import { conservatoryScene } from './conservatory.js';
import { greenhouseScene } from './greenhouse.js';
import { harborCafeScene } from './harborCafe.js';
import { observatoryScene } from './observatory.js';
import { teaTrainScene } from './teaTrain.js';
import { watchmakerScene } from './watchmaker.js';

export const SCENES = [
  greenhouseScene,
  watchmakerScene,
  harborCafeScene,
  conservatoryScene,
  teaTrainScene,
  observatoryScene,
];
