export default class Frame2 extends Phaser.GameObjects.Container {
  frameWidth: number;

  frameWidth1: number;

  frameHeight: number;

  borderTexture = 'dlg_label_border';

  cornerTexture = 'dlg_label_corner';

  borderTexture1 = 'dlg_panel_border';

  cornerTexture1 = 'dlg_panel_corner';

  backgroundColor1 = 0xf5f2ec;

  backgroundColor = 0xe1c095;

  constructor(scene: Phaser.Scene, x: number, y: number, w: number, w1: number, h: number) {
    super(scene, x, y);

    scene.add.existing(this);

    this.frameWidth = w;
    this.frameWidth1 = w1;
    this.frameHeight = h;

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
      .setScale(this.frameWidth - frameDepth, 1)
      .setOrigin(0, 0);
    this.add(top);

    const frameDepth1 = 10;

    // top1
    const top1 = this.scene.add
      .image(this.frameWidth, 0, this.borderTexture1)
      .setScale(this.frameWidth1 - frameDepth1, 1)
      .setOrigin(0, 0);
    this.add(top1);

    // right top
    const rightTop = this.scene.add
      .image(this.frameWidth + this.frameWidth1 - frameDepth1, 0, this.cornerTexture1)
      .setOrigin(0, 0)
      .setFlipX(true);
    this.add(rightTop);

    // right
    const right = this.scene.add
      .image(this.frameWidth + this.frameWidth1, frameDepth1, this.borderTexture1)
      .setScale(this.frameHeight - frameDepth1 * 2, 1)
      .setRotation(Math.PI / 2)
      .setOrigin(0, 0);
    this.add(right);

    // right bottom
    const rightBottom = this.scene.add
      .image(
        this.frameWidth + this.frameWidth1 - frameDepth1,
        this.frameHeight - frameDepth1,
        this.cornerTexture1,
      )
      .setOrigin(0, 0)
      .setFlip(true, true);
    this.add(rightBottom);

    // bottom1
    const bottom1 = this.scene.add
      .image(this.frameWidth, this.frameHeight - frameDepth1, this.borderTexture1)
      .setScale(this.frameWidth1 - frameDepth, 1)
      .setOrigin(0, 0)
      .setFlipY(true);
    this.add(bottom1);

    // bottom
    const bottom = this.scene.add
      .image(frameDepth, this.frameHeight - frameDepth, this.borderTexture)
      .setScale(this.frameWidth - frameDepth, 1)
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
        this.frameWidth - frameDepth,
        this.frameHeight - frameDepth * 2,
      )
      .setOrigin(0, 0)
      .setTint(this.backgroundColor);
    this.add(background);

    // bg1
    const background1 = this.scene.add
      .image(this.frameWidth, frameDepth1, 'white_1x1')
      .setScale(
        this.frameWidth1 - frameDepth1,
        this.frameHeight - frameDepth1 * 2,
      )
      .setOrigin(0, 0)
      .setTint(this.backgroundColor1);
    this.add(background1);
  }
}
