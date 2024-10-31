/* eslint-disable class-methods-use-this */
/* eslint-disable no-restricted-syntax */
import Phaser from 'phaser';
import Chicken from '../objects/Chicken';
import { BaseScene } from './BaseScene';
import { SceneName } from '../data/sceneNames';

interface Position {
  x: number;
  y: number;
}

interface ObjectsPosition {
  fusedChicken: Position;
  materialChickenA: Position;
  materialChickenB: Position;
  foreground: Position;
  foregroundMobile: Position;
  tankCenter: Position;
  tankLeft: Position;
  tankRight: Position;
  materialChickenAName: Position;
  materialChickenAInfo: Position;
  materialChickenBName: Position;
  materialChickenBInfo: Position;
  fusedChickenInfo: Position;
  serumInfo: Position;
  lockedTraitInfoA: Position;
  lockedTraitInfoB: Position
}

const fusionPositions: { desktop: ObjectsPosition, mobile: ObjectsPosition } = {
  desktop: {
    fusedChicken: { x: 960, y: 393 },
    materialChickenA: { x: 648, y: 363 },
    materialChickenB: { x: 1270, y: 363 },
    foreground: { x: 0, y: 0 },
    foregroundMobile: { x: 0, y: 0 },
    tankCenter: { x: 742, y: 3 },
    tankRight: { x: 1000, y: -65 },
    tankLeft: { x: 165, y: -65 },
    materialChickenAName: { x: 310, y: 425 },
    materialChickenAInfo: { x: 310, y: 500 },
    materialChickenBName: { x: 1230, y: 425 },
    materialChickenBInfo: { x: 1230, y: 500 },
    fusedChickenInfo: { x: 775, y: 580 },
    serumInfo: { x: 853, y: 780 },
    lockedTraitInfoA: { x: 325, y: 635 },
    lockedTraitInfoB: { x: 1235, y: 635 },
  },
  mobile: {
    fusedChicken: { x: 545, y: 363 },
    materialChickenA: { x: 270, y: 343 },
    materialChickenB: { x: 780, y: 343 },
    foreground: { x: 0, y: 0 },
    foregroundMobile: { x: 0, y: 0 },
    tankCenter: { x: 355, y: 60 },
    tankLeft: { x: -120, y: 0 },
    tankRight: { x: 560, y: 0 },
    materialChickenAName: { x: 185, y: 515 },
    materialChickenAInfo: { x: 185, y: 580 },
    materialChickenBName: { x: 585, y: 515 },
    materialChickenBInfo: { x: 585, y: 580 },
    fusedChickenInfo: { x: 355, y: 1080 },
    serumInfo: { x: 430, y: 1295 },
    lockedTraitInfoA: { x: 160, y: 690 },
    lockedTraitInfoB: { x: 610, y: 690 },
  },
};

export class FusionScene extends BaseScene {
  foreground: Phaser.GameObjects.Sprite

  foregroundMobile: Phaser.GameObjects.Sprite

  tankCenter: Phaser.GameObjects.Sprite

  tankLeft: Phaser.GameObjects.Sprite

  tankRight: Phaser.GameObjects.Sprite

  fusedChicken: Chicken

  materialChickenA: Chicken

  materialChickenB: Chicken

  fusedChickenInfo: Phaser.GameObjects.Text

  materialChickenAName: Phaser.GameObjects.Text

  materialChickenAInfo: Phaser.GameObjects.Text

  materialChickenBName: Phaser.GameObjects.Text

  materialChickenBInfo: Phaser.GameObjects.Text

  serumInfo: Phaser.GameObjects.Text

  lockedTraitInfoA: Phaser.GameObjects.Text

  lockedTraitInfoB: Phaser.GameObjects.Text

  isMobile = false;

  constructor() {
    super({
      key: SceneName.FusionScene,
    });
  }

  get positions() {
    if (this.isMobile) {
      return fusionPositions.mobile;
    }

    return fusionPositions.desktop;
  }

  create() {
    this.fusedChicken = new Chicken(this, this.positions.fusedChicken.x, this.positions.fusedChicken.y, 'Fusion2/Fusion_Empty', 0.14, 2);
    this.materialChickenA = new Chicken(this, this.positions.materialChickenA.x, this.positions.materialChickenA.y, 'Fusion2/Fusion_Empty2', 0.12, 2);
    this.materialChickenB = new Chicken(this, this.positions.materialChickenB.x, this.positions.materialChickenB.y, 'Fusion2/Fusion_Empty2_Flipped', 0.12, 2);

    this.foreground = this.add.sprite(this.positions.foreground.x, this.positions.foreground.y, 'fusionForeground').setOrigin(0).setDepth(1);
    this.foregroundMobile = this.add.sprite(this.positions.foregroundMobile.x, this.positions.foregroundMobile.y, 'fusionForegroundMobile').setOrigin(0).setDepth(1);

    this.tankCenter = this.add.sprite(this.positions.tankCenter.x, this.positions.tankCenter.y, 'tankCenter').setOrigin(0).setDepth(3);
    this.tankRight = this.add.sprite(this.positions.tankRight.x, this.positions.tankRight.y, 'tankSide').setOrigin(0).setDepth(3);
    this.tankLeft = this.add.sprite(this.positions.tankLeft.x, this.positions.tankLeft.y, 'tankSide').setOrigin(0).setDepth(3);
    this.tankLeft.flipX = true;

    this.foregroundMobile.setVisible(false);

    this.materialChickenAName = this.add.text(this.positions.materialChickenAName.x, this.positions.materialChickenAName.y, '', {
      fontSize: '27px',
      fontStyle: 'bold',
      fontFamily: 'Arial',
      align: 'center',
      fixedWidth: 385,
    }).setDepth(5);

    this.materialChickenAInfo = this.add.text(this.positions.materialChickenAInfo.x, this.positions.materialChickenAInfo.y, '', {
      fontSize: '27px',
      fontStyle: 'bold',
      fontFamily: 'Arial',
      align: 'center',
      fixedWidth: 385,
    }).setDepth(5);

    this.materialChickenBName = this.add.text(this.positions.materialChickenBName.x, this.positions.materialChickenBName.y, '', {
      fontSize: '27px',
      fontStyle: 'bold',
      fontFamily: 'Arial',
      align: 'center',
      fixedWidth: 385,
    }).setDepth(5);

    this.materialChickenBInfo = this.add.text(this.positions.materialChickenBInfo.x, this.positions.materialChickenBInfo.y, '', {
      fontSize: '27px',
      fontStyle: 'bold',
      fontFamily: 'Arial',
      align: 'center',
      fixedWidth: 385,
    }).setDepth(5);

    this.fusedChickenInfo = this.add.text(this.positions.fusedChickenInfo.x, this.positions.fusedChickenInfo.y, '', {
      fontSize: '27px',
      fontStyle: 'bold',
      fontFamily: 'Arial',
      align: 'center',
      fixedWidth: 360,
    }).setDepth(5);

    this.serumInfo = this.add.text(this.positions.serumInfo.x, this.positions.serumInfo.y, '0/0', {
      fontSize: '50px',
      fontStyle: 'bold',
      fontFamily: 'Arial',
      color: '#4e0702',
      align: 'center',
      fixedWidth: 215,
    }).setDepth(5);

    this.lockedTraitInfoA = this.add.text(this.positions.lockedTraitInfoA.x, this.positions.lockedTraitInfoA.y, '', {
      fontSize: '27px',
      fontStyle: 'bold',
      fontFamily: 'Arial',
      align: 'center',
      fixedWidth: 360,
    }).setDepth(5);

    this.lockedTraitInfoB = this.add.text(this.positions.lockedTraitInfoB.x, this.positions.lockedTraitInfoB.y, '', {
      fontSize: '27px',
      fontStyle: 'bold',
      fontFamily: 'Arial',
      align: 'center',
      fixedWidth: 360,
    }).setDepth(5);

    this.resetPositions();
    this.emit('ready');
  }

  preload() {
    this.load.spineBinary(
      'ChickenDerby_Animation-Skel',
      '/assets/chicken/spine/ChickenDerby_Animation.skel',
    );
    this.load.spineAtlas(
      'ChickenDerby_Animation-Atlas',
      '/assets/chicken/spine/ChickenDerby_Animation.atlas',
    );

    this.load.spritesheet('fusionForeground', '/assets/chicken/images/fusion/fusion_foreground.png', { frameWidth: 1920, frameHeight: 1080 });
    this.load.spritesheet('fusionForegroundMobile', '/assets/chicken/images/fusion/fusion_foreground_mobile.png', { frameWidth: 1080, frameHeight: 1566 });
    this.load.spritesheet('tankCenter', '/assets/chicken/images/fusion/tank_center.png', { frameWidth: 434, frameHeight: 428 });
    this.load.spritesheet('tankSide', '/assets/chicken/images/fusion/tank_side.png', { frameWidth: 758, frameHeight: 507 });
  }

  private setChickenName(obj: Phaser.GameObjects.Text, name: string) {
    if (name.length >= 20) {
      const halfLength = Math.ceil(name.length / 2);
      const firstHalf = name.substring(0, halfLength);
      const secondHalf = name.substring(halfLength);

      obj.setText([firstHalf, secondHalf]);
      obj.setPosition(obj.x, this.positions.materialChickenAName.y);
    } else {
      obj.setText(name);
      obj.setPosition(obj.x, this.positions.materialChickenAName.y + 15);
    }
  }

  public setFusedChicken(attributes) {
    if (!this.fusedChicken) {
      return;
    }

    if (attributes) {
      this.fusedChickenInfo.setText([`${attributes.heritage}  ${attributes.perfection}%`, `${attributes.talent}  ${attributes.stock}`]);
      this.fusedChicken.setAttributes(attributes);
    } else {
      this.fusedChickenInfo.setText('');
    }

    this.fusedChicken.play('Fusion2/Fusion_Empty', true);
  }

  public cleanChickens() {
    if (this.fusedChicken) {
      this.fusedChicken.play('Fusion2/Fusion_Empty', true);
      this.fusedChickenInfo.setText('');
    }

    if (this.materialChickenA) {
      this.materialChickenA.play('Fusion2/Fusion_Empty2');
      this.materialChickenAName.setText('');
      this.materialChickenAInfo.setText('');
    }

    if (this.materialChickenB) {
      this.materialChickenB.play('Fusion2/Fusion_Empty2_Flipped');
      this.materialChickenBName.setText('');
      this.materialChickenBInfo.setText('');
    }
  }

  public setMaterialChickenA(attributes) {
    if (!this.materialChickenA) {
      return;
    }

    if (!attributes) {
      this.materialChickenA.play('Fusion2/Fusion_Empty2');
      this.materialChickenAName.setText('');
      this.materialChickenAInfo.setText('');
      return;
    }

    this.materialChickenA.setAttributes(attributes);
    this.setChickenName(this.materialChickenAName, attributes.name);
    this.materialChickenAInfo.setText([`${attributes.heritage}  ${attributes.perfection}%`, `${attributes.talent}  ${attributes.stock}`]);
    this.materialChickenA.play('Fusion2/Fusion_Fused_Floating', true);
  }

  public setMaterialChickenB(attributes) {
    if (!this.materialChickenB) {
      return;
    }

    if (!attributes) {
      this.materialChickenB.play('Fusion2/Fusion_Empty2_Flipped');
      this.materialChickenBName.setText('');
      this.materialChickenBInfo.setText('');
      return;
    }

    this.materialChickenB.setAttributes(attributes);
    this.setChickenName(this.materialChickenBName, attributes.name);
    this.materialChickenBInfo.setText([`${attributes.heritage}  ${attributes.perfection}%`, `${attributes.talent}  ${attributes.stock}`]);
    this.materialChickenB.play('Fusion2/Fusion_Fused_Floating2_Flipped', true);
  }

  public setSerumInfo(serum: number, total: number) {
    if (!this.serumInfo) {
      return;
    }

    this.serumInfo.setText(`${serum}/${total}`);

    if (serum > total) {
      this.serumInfo.setColor('red');
    } else {
      this.serumInfo.setColor('#4e0702');
    }
  }

  public setLockTraitInfoA(traits: string[]) {
    this.lockedTraitInfoA?.setText(traits);
  }

  public setLockTraitInfoB(traits: string[]) {
    this.lockedTraitInfoB?.setText(traits);
  }

  public setIsMobile(value: boolean) {
    this.isMobile = value;
    this.resetPositions();
  }

  resetPositions() {
    if (!this.foregroundMobile) {
      return;
    }

    if (this.isMobile) {
      this.foregroundMobile.setVisible(true);
      this.foreground.setVisible(false);
      this.game.scale.setGameSize(1080, 1566);
      this.tankCenter.setScale(0.82, 0.82);
      this.tankLeft.setScale(0.82, 0.82);
      this.tankRight.setScale(0.82, 0.82);
      this.materialChickenA.chicken.setScale(0.09);
      this.materialChickenB.chicken.setScale(0.09);
      this.fusedChicken.chicken.setScale(0.1);
      this.materialChickenAName.setStyle({
        fixedWidth: 300,
      });
      this.materialChickenAInfo.setStyle({
        fixedWidth: 300,
      });
      this.materialChickenBName.setStyle({
        fixedWidth: 300,
      });
      this.materialChickenBInfo.setStyle({
        fixedWidth: 300,
      });
      this.lockedTraitInfoA.setStyle({
        fixedWidth: 300,
      });
      this.lockedTraitInfoB.setStyle({
        fixedWidth: 300,
      });
    } else {
      this.foregroundMobile.setVisible(false);
      this.foreground.setVisible(true);
      this.game.scale.setGameSize(1920, 1080);
      this.tankCenter.setScale(1);
      this.tankLeft.setScale(1);
      this.tankRight.setScale(1);
      this.materialChickenA.chicken.setScale(0.12);
      this.materialChickenB.chicken.setScale(0.12);
      this.fusedChicken.chicken.setScale(0.14);
      this.materialChickenAName.setStyle({
        fixedWidth: 385,
      });
      this.materialChickenAInfo.setStyle({
        fixedWidth: 385,
      });
      this.materialChickenBName.setStyle({
        fixedWidth: 385,
      });
      this.materialChickenBInfo.setStyle({
        fixedWidth: 385,
      });
      this.lockedTraitInfoA.setStyle({
        fixedWidth: 360,
      });
      this.lockedTraitInfoB.setStyle({
        fixedWidth: 360,
      });
    }

    this.fusedChicken.chicken.setPosition(this.positions.fusedChicken.x, this.positions.fusedChicken.y);
    this.materialChickenA.chicken.setPosition(this.positions.materialChickenA.x, this.positions.materialChickenA.y);
    this.materialChickenB.chicken.setPosition(this.positions.materialChickenB.x, this.positions.materialChickenB.y);
    this.foreground.setPosition(this.positions.foreground.x, this.positions.foreground.y);
    this.foregroundMobile.setPosition(this.positions.foregroundMobile.x, this.positions.foregroundMobile.y);
    this.tankCenter.setPosition(this.positions.tankCenter.x, this.positions.tankCenter.y);
    this.tankLeft.setPosition(this.positions.tankLeft.x, this.positions.tankLeft.y);
    this.tankRight.setPosition(this.positions.tankRight.x, this.positions.tankRight.y);
    this.materialChickenAName.setPosition(this.positions.materialChickenAName.x, this.positions.materialChickenAName.y);
    this.materialChickenAInfo.setPosition(this.positions.materialChickenAInfo.x, this.positions.materialChickenAInfo.y);
    this.materialChickenBName.setPosition(this.positions.materialChickenBName.x, this.positions.materialChickenBName.y);
    this.materialChickenBInfo.setPosition(this.positions.materialChickenBInfo.x, this.positions.materialChickenBInfo.y);
    this.fusedChickenInfo.setPosition(this.positions.fusedChickenInfo.x, this.positions.fusedChickenInfo.y);
    this.serumInfo.setPosition(this.positions.serumInfo.x, this.positions.serumInfo.y);
    this.lockedTraitInfoA.setPosition(this.positions.lockedTraitInfoA.x, this.positions.lockedTraitInfoA.y);
    this.lockedTraitInfoB.setPosition(this.positions.lockedTraitInfoB.x, this.positions.lockedTraitInfoB.y);
  }
}
