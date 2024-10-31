import { SpineGameObject } from '@esotericsoftware/spine-phaser';

/* eslint-disable no-restricted-syntax */
export default class Chicken extends Phaser.GameObjects.Container {
  chicken: SpineGameObject;

  constructor(scene: Phaser.Scene, x, y, animation, scale, depth = 5000) {
    super(scene, x, y);

    this.chicken = scene.make.spine({
      x,
      y,
      dataKey: 'ChickenDerby_Animation-Skel',
      atlasKey: 'ChickenDerby_Animation-Atlas',
    });

    scene.add.existing(this.chicken);
    this.chicken.animationState.setAnimation(0, animation, true);
    this.chicken.setScale(scale);
    this.chicken.setDepth(depth);
    this.setAttributes({}, []);
  }

  public setAttributes(attributes, clothings = []) {
    this.setSkin(attributes.baseBody);
    this.setStripes(attributes.stripes || '#N/A');
    this.setBeakAccessory(attributes.beakAccessory || '#N/A');
    this.setEyes(attributes.eyesType);
    this.setBeak(attributes.beakColor);
    this.setComb(attributes.combColor);
    this.setWattle(attributes.wattleColor);
    this.setLegs(attributes.legs);
    this.unsetWearables();

    for (const clothing of clothings) {
      if (clothing.type === 'Body') {
        this.setBody(clothing.clothingId);
      } else if (clothing.type === 'Head') {
        this.setHair(clothing.clothingId);
      } else if (clothing.type === 'Eyes') {
        this.setGlasses(clothing.clothingId);
      } else if (clothing.type === 'Neck') {
        this.setNecklace(clothing.clothingId);
      } else if (clothing.type === 'Feet') {
        this.setShoes(clothing.clothingId);
      }
    }
  }

  unsetWearables() {
    this.setBody('#N/A');
    this.setNecklace('#N/A');
    this.setGlasses('#N/A');
    this.setShoes('#N/A');
    this.setHair('#N/A');
  }

  public destroyChicken() {
    this.chicken.destroy(true);
  }

  play(name, loop = false) {
    this.chicken.animationState.setAnimation(0, name, loop);
  }

  setSkin(name) {
    const skeletonData = this.chicken.skeleton.data;

    try {
      const skin = skeletonData.findSkin(name);
      if (skin) {
        this.chicken.skeleton.setSkin(skin);
      } else {
        this.chicken.skeleton.setSkin(skeletonData.findSkin('Eggshell'));
      }
    } catch (e) {
      this.chicken.skeleton.setSkin(skeletonData.findSkin('Eggshell'));
    }
  }

  setAttribute(slotName, attrPath, attrName, defaultValue) {
    if (attrName === '#N/A') {
      this.chicken.skeleton.setAttachment(slotName, null);
      return;
    }

    try {
      if (attrName !== '' && attrName != null) {
        this.chicken.skeleton.setAttachment(slotName, attrPath + attrName);
      }
    } catch (e) {
      this.chicken.skeleton.setAttachment(slotName, attrPath + defaultValue);
    }
  }

  setComb(name) {
    this.setAttribute('comb', 'comb/', name, 'Red');
  }

  setBeak(name) {
    this.setAttribute('beak', 'beak/', name, 'Gold');
  }

  setEyes(name) {
    this.setAttribute('eyes2', 'eyes/', name, 'Determined');
  }

  setWattle(name) {
    this.setAttribute('wattle', 'wattle/wattle', name, 'Red');
  }

  setStripes(name) {
    this.setAttribute('stripes', 'Stripes/', name, 'Stripes_Empty');
  }

  setBeakAccessory(name) {
    this.setAttribute('beackAccessory', '', name, '');
  }

  setLegs(name) {
    this.setAttribute('foot2', 'legs/', name, 'legsHen');
    this.setAttribute('foot', 'legs/', name, 'legsHen');
  }

  setHair(name) {
    this.setAttribute('Hat_Attributes', `accessorries and effects/hat_attributes/${name}/`, name, '');
  }

  setBody(name) {
    this.setAttribute('Costumes', `accessorries and effects/Costumes/${name}/`, name, '');
  }

  setNecklace(name) {
    this.setAttribute('Necklaces and Scarfs', `accessorries and effects/necklaces and scarfs/${name}/`, name, '');
  }

  setGlasses(name) {
    this.setAttribute('Glasses', `accessorries and effects/glasses/${name}/`, name, '');
  }

  setShoes(name) {
    this.setAttribute('Costumes/Shoe2', `accessorries and effects/shoe/${name}/`, name, '');
    this.setAttribute('Costumes/Shoe', `accessorries and effects/shoe/${name}/`, name, '');
  }
}
