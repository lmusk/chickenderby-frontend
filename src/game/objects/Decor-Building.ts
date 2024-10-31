import { WorldMapScene } from '../scenes/old-world-map/Home';
import dims from '../data/dims';

export default class DecorBuilding {
  scene: WorldMapScene;

  x: number;

  y: number;

  xOrig: number;

  yOrig: number;

  inputSpriteUnSelectScale: number;

  inputSprite: Phaser.GameObjects.Sprite;

  constructor(
    scene: WorldMapScene,
    x: number,
    y: number,
    spriteName: string,
  ) {
    this.scene = scene;

    this.x = x;
    this.y = y;

    this.xOrig = x;
    this.yOrig = y;

    this.inputSprite = this.scene.add.sprite(
      this.x,
      this.y,
      'sheet-decors',
      spriteName,
    );
    this.inputSprite.setOrigin(0.5, 0.5);
    this.scene.gameGrp.add(this.inputSprite);
    this.inputSpriteUnSelectScale = 1;
    this.inputSprite.setScale(this.inputSpriteUnSelectScale);
    this.inputSprite.setDepth(3);
  }

  updateInputSpriteScale(scaleMultiplier: number) {
    this.inputSpriteUnSelectScale *= scaleMultiplier;
    this.inputSprite.setScale(this.inputSpriteUnSelectScale);
  }

  updatePosition(x: number, y: number) {
    this.x = x;
    this.y = y;

    this.xOrig = x;
    this.yOrig = y;

    this.inputSprite.x = x;
    this.inputSprite.y = y;
  }

  newAdjust(diffX: number, diffY: number) {
    this.x = diffX;
    this.y = diffY;

    this.inputSprite.x = (dims.gameWidth / 2) + this.x;
    this.inputSprite.y = (dims.gameHeight / 2) + this.y;
  }
}
