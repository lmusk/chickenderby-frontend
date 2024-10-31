export default class Frame extends Phaser.GameObjects.Container {
  frameWidth: number;

  frameHeight: number;

  borderTexture = 'dlg_panel_border';

  cornerTexture = 'dlg_panel_corner';

  backgroundColor = 0xf5f2ec;

  constructor(scene: Phaser.Scene, x: number, y: number, w: number, h: number, isLabel: boolean) {
    super(scene, x, y);

    scene.add.existing(this);

    this.frameWidth = w;
    this.frameHeight = h;

    if (isLabel) {
      this.borderTexture = 'dlg_label_border';
      this.cornerTexture = 'dlg_label_corner';
      this.backgroundColor = 0xe1c095;
    }

    this.createFrame();
  }

  createFrame() {
    // left top
    const leftTop = this.scene.add.image(0, 0, this.cornerTexture).setOrigin(0, 0);
    this.add(leftTop);
    const frameDepth = leftTop.width;

    // top
    const top = this.scene.add
      .image(frameDepth, 0, this.borderTexture)
      .setScale(this.frameWidth - frameDepth * 2, 1)
      .setOrigin(0, 0);
    this.add(top);

    // right top
    const rightTop = this.scene.add
      .image(this.frameWidth - frameDepth, 0, this.cornerTexture)
      .setOrigin(0, 0)
      .setFlipX(true);
    this.add(rightTop);

    // right
    const right = this.scene.add
      .image(this.frameWidth, frameDepth, this.borderTexture)
      .setScale(this.frameHeight - frameDepth * 2, 1)
      .setRotation(Math.PI / 2)
      .setOrigin(0, 0);
    this.add(right);

    // right bottom
    const rightBottom = this.scene.add
      .image(
        this.frameWidth - frameDepth,
        this.frameHeight - frameDepth,
        this.cornerTexture,
      )
      .setOrigin(0, 0)
      .setFlip(true, true);
    this.add(rightBottom);

    // bottom
    const bottom = this.scene.add
      .image(frameDepth, this.frameHeight - frameDepth, this.borderTexture)
      .setScale(this.frameWidth - frameDepth * 2, 1)
      .setOrigin(0, 0)
      .setFlipY(true);
    this.add(bottom);

    // left bottom
    const leftBottom = this.scene.add
      .image(0, this.frameHeight - frameDepth, this.cornerTexture)
      .setOrigin(0, 0)
      .setFlipY(true);
    this.add(leftBottom);

    // left
    const left = this.scene.add
      .image(0, this.frameHeight - frameDepth, this.borderTexture)
      .setScale(this.frameHeight - frameDepth * 2, 1)
      .setRotation(-Math.PI / 2)
      .setOrigin(0, 0);
    this.add(left);

    // bg
    const background = this.scene.add
      .image(frameDepth, frameDepth, 'white_1x1')
      .setScale(
        this.frameWidth - frameDepth * 2,
        this.frameHeight - frameDepth * 2,
      )
      .setOrigin(0, 0)
      .setTint(this.backgroundColor);
    this.add(background);
  }
}
