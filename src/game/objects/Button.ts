import { WorldMapScene } from '../scenes/old-world-map/Home';

export default class Button extends Phaser.GameObjects.Container {
  bg: Phaser.GameObjects.Sprite;

  icon: Phaser.GameObjects.Sprite;

  xOrig: number;

  yOrig: number;

  constructor(scene: WorldMapScene) {
    super(scene);

    this.scene.add.existing(this);

    this.init();
  }

  init() {
    this.bg = this.scene.add.sprite(0, 0, 'sheet-decors', 'Button');
    this.bg.setOrigin(0.5, 0.5);
    this.add(this.bg);

    this.icon = this.scene.add.sprite(0, 0, 'sheet-decors', 'Zoom_In_icon');
    this.icon.setOrigin(0.5, 0.5);
    this.add(this.icon);
  }

  updateIcon(texture: string, frameName: string) {
    this.icon.setTexture(texture, frameName);
  }

  addInteractivity(cbk: any, ctxt: any) {
    this.bg.setInteractive().on('pointerdown', cbk, ctxt);
  }

  updatePosition(x: number, y: number) {
    this.x = x;
    this.y = y;

    this.xOrig = x;
    this.yOrig = y;
  }

  adjust() {
    this.x = this.xOrig;
    this.y = this.yOrig;
  }
}
