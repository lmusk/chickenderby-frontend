import Frame from './Frame';

export default class SubTitle extends Phaser.GameObjects.Container {
  constructor(scene: Phaser.Scene, x: number, y: number, w: number, h: number, t: string) {
    super(scene, x, y);

    scene.add.existing(this);

    const frame = new Frame(scene, 0, 0, w, h, true);
    this.add(frame);

    const nameText = this.scene.add
      .text(15, h / 2, t, {
        fontSize: '24px',
        fontFamily: 'Arial',
        color: '#3d2704',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0, 0.5);

    this.add(nameText);
  }
}
