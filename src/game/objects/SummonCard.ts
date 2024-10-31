import { SpineGameObject } from '@esotericsoftware/spine-phaser';

/* eslint-disable no-restricted-syntax */
export default class SummonCard extends Phaser.GameObjects.Container {
  card: SpineGameObject;

  constructor(
    scene: Phaser.Scene,
    trainingPartner: any,
    x: number,
    y: number,
    scale = 1,
  ) {
    const { skinName, rarity, speciality } = trainingPartner;
    super(scene, x, y);

    scene.add.existing(this);

    this.card = scene.add
      .spine(0, 0, 'Summon_Card-skel', 'Summon_Card-atlas')
      .setScale(scale);

    this.setSkin(skinName);
    this.setRarity(rarity);
    this.setSpeciality(speciality);

    this.add(this.card);

    this.card.animationState.addListener({
      complete: (e) => {
        if (e.animation.name === 'Card_Off') {
          this.destroy(true);
        }
      },
    });
  }

  setSkin(skinName) {
    try {
      const skeletonData = this.card.skeleton.data;
      const skin = skeletonData.findSkin(skinName);

      this.card.skeleton.setSkin(skin);
    } catch (err) {
      //
    }
  }

  setRarity(rarity: string) {
    try {
      this.card.skeleton.setAttachment('RarityIcons', rarity.toUpperCase());
    } catch (err) {
      //
    }
  }

  setSpeciality(speciality: string) {
    try {
      this.card.skeleton.setAttachment(
        'TrainingIcons',
        speciality,
      );
    } catch (err) {
      //
    }
  }
}
