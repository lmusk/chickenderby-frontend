import { SpineGameObject } from '@esotericsoftware/spine-phaser';
import { WorldMapScene } from '../scenes/old-world-map/Home';
import dims from '../data/dims';

export default class Building {
  scene: WorldMapScene;

  x: number;

  y: number;

  xOrig: number;

  yOrig: number;

  animOffsetX: number;

  animOffsetY: number;

  buildingID: number;

  inputSpriteUnSelectScale: number;

  inputSprite: Phaser.GameObjects.Sprite;

  buildingAnim: SpineGameObject;

  hoverSFX: Phaser.Sound.BaseSound;

  constructor(
    scene: WorldMapScene,
    private name: string,
    x: number,
    y: number,
    spriteName: string,
    buildingID: number,
  ) {
    this.scene = scene;

    this.x = x;
    this.y = y;

    this.xOrig = x;
    this.yOrig = y;

    this.buildingID = buildingID;

    this.inputSprite = this.scene.add.sprite(
      this.x,
      this.y,
      'sheet',
      spriteName,
    );
    this.inputSprite.setOrigin(0.5, 0.5);
    this.inputSpriteUnSelectScale = 0.87 / 0.15;
    this.inputSprite.setScale(this.inputSpriteUnSelectScale);
    this.inputSprite.setDepth(0);

    this.scene.gameGrp.addAt(this.inputSprite, 0);
  }

  updateInputSpriteScale(scaleMultiplier: number) {
    this.inputSpriteUnSelectScale *= scaleMultiplier;
    this.inputSprite.setScale(this.inputSpriteUnSelectScale);
  }

  init(
    addInput: boolean,
    addAnim: boolean,
    spineName: string,
    animOffsetX: number,
    animOffsetY: number,
  ) {
    if (addInput) {
      this.addInputOnBuilding(true);
    }

    if (addAnim) {
      this.animOffsetX = animOffsetX;
      this.animOffsetY = animOffsetY;

      this.addAnimOnBuilding(
        animOffsetX,
        animOffsetY,
        `${spineName}-data`,
        `${spineName}-atlas`,
      );
    }
  }

  addInputOnBuilding(pixelPerfect: boolean) {
    if (pixelPerfect) {
      this.inputSprite.setInteractive({ pixelPerfect: true });
    } else {
      this.inputSprite.setInteractive();
    }
    this.inputSprite.setInteractive().on('pointerdown', this.scene.showClickFX, this.scene);
    this.inputSprite.on('pointerdown', () => {
      this.scene.emit('click', this.name);
    });
    this.inputSprite.on('pointerover', () => {
      this.scene.onBuildOver(this);
    });
    this.inputSprite.on('pointerout', () => {
      this.scene.onBuildOut(this);
    });
  }

  addSFX(sfxName: string) {
    this.hoverSFX = this.scene.sound.add(sfxName);
  }

  fadeInHoverSFX() {
    if (!this.hoverSFX) return;

    this.scene.tweens.add({
      targets: this.hoverSFX,
      volume: { from: 0, to: 1 },
      ease: Phaser.Math.Easing.Linear,
      duration: 500,
    });
    this.hoverSFX.play();
  }

  fadeOutHoverSFX() {
    if (!this.hoverSFX) return;

    this.scene.tweens.add({
      targets: this.hoverSFX,
      volume: { from: 1, to: 0 },
      ease: Phaser.Math.Easing.Linear,
      duration: 500,
      onComplete: () => {
        this.hoverSFX.play();
      },
    });
  }

  addAnimOnBuilding(
    offsetX: number,
    offsetY: number,
    animData: any,
    animAtlas: any,
  ) {
    // building.alpha = 0;
    this.buildingAnim = this.scene.add.spine(
      this.x + offsetX,
      this.y + offsetY,
      animData,
      animAtlas,
    );

    // this.buildingAnim.setVisible(false);
    this.buildingAnim.setDepth(3);
    this.scene.gameGrp.add(this.buildingAnim);
    this.buildingAnim.animationState.setAnimation(0, 'animation_no_glow', true);
  }

  select() {
    this.fadeInHoverSFX();
    this.inputSprite.setScale(this.inputSpriteUnSelectScale * 1.03);
    if (this.buildingAnim) {
      this.buildingAnim.animationState.setAnimation(0, 'animation_glow', true);
      this.buildingAnim.skeleton.setToSetupPose();
    }
  }

  unSelect() {
    this.fadeOutHoverSFX();
    this.inputSprite.setScale(this.inputSpriteUnSelectScale);
    if (this.buildingAnim) {
      this.buildingAnim.animationState.setAnimation(
        0,
        'animation_no_glow',
        true,
      );
      this.buildingAnim.skeleton.setToSetupPose();
    }
  }

  newAdjust(diffX: number, diffY: number) {
    this.x = diffX;
    this.y = diffY;

    this.inputSprite.x = (dims.gameWidth / 2) + this.x;
    this.inputSprite.y = (dims.gameHeight / 2) + this.y;

    if (this.buildingAnim) {
      this.buildingAnim.x = this.inputSprite.x + this.animOffsetX;
      this.buildingAnim.y = this.inputSprite.y + this.animOffsetY;
    }
  }
}
