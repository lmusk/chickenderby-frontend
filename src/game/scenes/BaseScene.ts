import EventEmitter from 'events';
import { SceneName } from '../data/sceneNames';
import { Game } from '..';

export class BaseScene extends Phaser.Scene {
  private eventEmitter: EventEmitter = new EventEmitter();

  isReady = false;

  public on(eventName: string, listener: (...args: any[]) => void): void {
    this.eventEmitter.on(eventName, listener);
  }

  public emit(eventName: string, ...args: any[]): boolean {
    if (eventName === 'ready') {
      this.isReady = true;
    }

    return this.eventEmitter.emit(eventName, ...args);
  }

  public remove(eventName: string, listener: (...args: any[]) => void): void {
    this.eventEmitter.removeListener(eventName, listener);
  }

  public startScene(sceneName: SceneName) {
    this.scene.start(sceneName);
    (this.game as Game).currentScene = sceneName;
  }
}
