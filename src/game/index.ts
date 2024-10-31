import { SpinePlugin } from '@esotericsoftware/spine-phaser';
import UIPlugin from 'phaser3-rex-plugins/templates/ui/ui-plugin.js';
import { sleep } from 'src/utils/utils';
import { ChickenScene } from './scenes/ChickenScene';
import { FusionScene } from './scenes/FusionScene';
import { worldMapScenes } from './scenes/worldMap';
import { SceneName } from './data/sceneNames';
import { summonScenes } from './scenes/summon';

/* eslint-disable no-useless-constructor */
const gameConfig = {
  type: Phaser.WEBGL,
  transparent: true,
  parent: 'chicken-game',
  scale: {
    mode: Phaser.Scale.FIT,
    width: 250,
    height: 250,
  },
  scene: [ChickenScene, FusionScene, ...worldMapScenes, ...summonScenes],
  plugins: {
    scene: [
      { key: 'spine.SpinePlugin', plugin: SpinePlugin, mapping: 'spine' },
      { key: 'rexUI', plugin: UIPlugin, mapping: 'rexUI' },
    ],
  },
};

export class Game extends Phaser.Game {
  static instance: Game;

  static isReady: boolean;

  currentScene = SceneName.ChickenScene;

  constructor(config: Phaser.Types.Core.GameConfig) {
    super(config);
  }

  static getInstance() {
    if (this.instance) {
      return this.instance;
    }

    this.instance = new Game(gameConfig);

    return this.instance;
  }

  async waitUtilLoadGame(count = 0): Promise<any> {
    if (Game.isReady) {
      return true;
    }

    const scene = this.scene.getScene('Chicken') as ChickenScene;

    if (scene?.chicken) {
      Game.isReady = true;
      return true;
    }

    if (count > 50) {
      return true;
    }

    await sleep(100);

    return this.waitUtilLoadGame(count + 1);
  }

  switchScene(newScene: SceneName) {
    if (this.currentScene === newScene) {
      return;
    }

    this.scene.switch(this.currentScene, newScene);
    this.currentScene = newScene;
  }
}
