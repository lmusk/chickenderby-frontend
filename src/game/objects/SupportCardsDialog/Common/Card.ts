import { SpineGameObject } from '@esotericsoftware/spine-phaser';

/* eslint-disable no-restricted-syntax */
export default class Card extends Phaser.GameObjects.Container {
  card: SpineGameObject;

  constructor(
    scene: Phaser.Scene,
    trainingPartner: any,
    x: number,
    y: number,
    scale = 1,
  ) {
    super(scene, x, y);

    scene.add.existing(this);

    this.createCard(trainingPartner, scale);
  }

  createCard(trainingPartner, scale) {
    const { skinName, rarity, speciality } = trainingPartner;
    const card = this.scene.add
      .image(0, 0, skinName)
      .setOrigin(0, 0)
      .setScale(scale);
    const rarityIcon = this.scene.add
      .image(20 * scale, 0, rarity?.toUpperCase())
      .setOrigin(0, 0)
      .setScale(scale);

    const specialityIcon = this.scene.add
      .image(card.width * scale, 0, speciality)
      .setOrigin(1, 0)
      .setScale(scale);

    this.add(card);
    this.add(rarityIcon);
    this.add(specialityIcon);
  }
}
