// import { SpineGameObject } from '@esotericsoftware/spine-phaser';
import { SceneName } from 'src/game/data/sceneNames';
// import Chicken from 'src/game/objects/Chicken';
// import DecorBuilding from 'src/game/objects/Decor-Building';
import { addGlowEffect, removeGlowEffect } from 'src/game/utils';
// import Button from '../../objects/Button';
// import dims from '../../data/dims';
import dimensions from '../../data/dimensions';
// import Building from '../../objects/Building';
import { BaseScene } from '../BaseScene';
import SupportCardsDialog from '../../objects/SupportCardsDialog';

export class WorldMapScene extends BaseScene {
  cardDialog: SupportCardsDialog;

  zoomInBtn: Phaser.GameObjects.Image;

  zoomOutBtn: Phaser.GameObjects.Image;

  trainingPartners: any = [];

  trainingPartnersCount = 0;

  trainingPartnersTotalCount = 0;

  overLayer: Phaser.GameObjects.Rectangle;

  sky: Phaser.GameObjects.Image;

  skyNights: Phaser.GameObjects.Image[];

  clouds: Phaser.GameObjects.Image[] = [];

  mountain: Phaser.GameObjects.Image;

  hills: Phaser.GameObjects.Image[] = [];

  trees: Phaser.GameObjects.Image;

  hence1: Phaser.GameObjects.Image;

  hence2: Phaser.GameObjects.Image;

  grass: Phaser.GameObjects.Image;

  stoneYard: Phaser.GameObjects.Image;

  barn: Phaser.GameObjects.Image;

  raceStadium: Phaser.GameObjects.Image;

  chickenCoop: Phaser.GameObjects.Image;

  summonPlace: Phaser.GameObjects.Image;

  isDay = true;

  jewelText: Phaser.GameObjects.Text;

  bawkText: Phaser.GameObjects.Text;

  constructor() {
    super({ key: SceneName.WorldMapScene });
  }

  preload() {
    this.load.plugin(
      'rexglowfilterpipelineplugin',
      'https://raw.githubusercontent.com/rexrainbow/phaser3-rex-notes/master/dist/rexglowfilterpipelineplugin.min.js',
      true,
    );
  }

  init() {
    //
  }

  create() {
    this.createEnvironment();

    this.emit('ready');
  }

  private createEnvironment() {
    this.sky = this.add.image(0, 0, 'sky').setOrigin(0);
    this.skyNights = [
      this.add.image(0, 0, 'sky_night').setOrigin(0).setScale(1.5).setAlpha(0),
      this.add.image(800 * 1.5, 0, 'sky_night').setOrigin(0).setScale(1.5).setAlpha(0),
    ];

    this.clouds = [
      this.add.image(0, 0, 'cloud_6').setOrigin(0),
      this.add.image(1260, 0, 'cloud_5').setOrigin(0),
      this.add.image(210, 70, 'cloud_4').setOrigin(0),
      this.add.image(1533, 115, 'cloud_3').setOrigin(0),
      this.add.image(1270, 280, 'cloud_2').setOrigin(0),
    ];

    this.mountain = this.add.image(0, 240, 'mountain').setOrigin(0);

    this.hills = [
      this.add.image(dimensions.width, 362, 'hill_1').setOrigin(1, 0),
      this.add.image(0, 256, 'hill_2').setOrigin(0),
      this.add.image(0, 350, 'hill_3').setOrigin(0),
    ];

    this.trees = this.add.image(0, 407, 'trees').setOrigin(0);

    this.grass = this.add
      .image(dimensions.width / 2, dimensions.height, 'grass')
      .setOrigin(0.5, 1);
    this.stoneYard = this.add
      .image(dimensions.width / 2, dimensions.height, 'stone_yard')
      .setOrigin(0.5, 1);

    this.hence1 = this.add
      .image(dimensions.width / 2, dimensions.height, 'fence_1')
      .setOrigin(0.5, 1);
    this.hence2 = this.add.image(dimensions.width / 2, 460, 'fence_2').setOrigin(0.5, 0);

    const barnContainer = this.add.container(1188, 256);
    this.barn = this.add.image(0, 0, 'barn').setOrigin(0);
    const barnBtnContainer = this.add.container(510, 180);
    const barnBtn = this.add.image(0, 0, 'btn_sign').setOrigin(0.5);
    const barnBtnText = this.add
      .text(0, 0, 'Training', {
        fontSize: '22px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5);

    this.barn
      .setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, barnBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, barnBtn);
      })
      .on('pointerdown', () => {
        this.emit('click', 'training');
      });

    barnBtnContainer.add(barnBtn);
    barnBtnContainer.add(barnBtnText);
    barnContainer.add(this.barn);
    barnContainer.add(barnBtnContainer);

    const summonLocationContainer = this.add.container(1067, 120);
    this.summonPlace = this.add
      .image(0, 0, 'summon_location')
      .setOrigin(0);
    const summonLocationBtnContainer = this.add
      .container(280, 100)
      .setSize(205, 55);
    const summonLocationBtn = this.add.image(0, 0, 'btn_sign').setOrigin(0.5);
    const summonLocationBtnText = this.add
      .text(0, 0, 'Summon', {
        fontSize: '22px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5);

    const flow1 = this.add.particles(
      1252 - 1067,
      268 - 120,
      'flares',
      {
        frame: 'blue',
        color: [0x70e1fc],
        lifespan: 5000,
        angle: { min: -269, max: -271 },
        scale: { start: 0.05, end: 0.01, ease: 'sine.out' },
        speed: { min: 40, max: 10 },
        advance: 1000,
        blendMode: 'ADD',
      },
    );

    const flow2 = this.add.particles(
      1218 - 1067,
      288 - 120,
      'flares',
      {
        frame: 'blue',
        color: [0x70e1fc],
        lifespan: 4000,
        angle: { min: -269, max: -271 },
        scale: { start: 0.05, end: 0, ease: 'sine.out' },
        speed: { min: 40, max: 10 },
        advance: 1000,
        blendMode: 'ADD',
      },
    );

    const flow3 = this.add.particles(
      1199 - 1067,
      302 - 120,
      'flares',
      {
        frame: 'blue',
        color: [0x70e1fc],
        lifespan: 4000,
        angle: { min: -269, max: -271 },
        scale: { start: 0.05, end: 0.01, ease: 'sine.out' },
        speed: { min: 40, max: 10 },
        advance: 1000,
        blendMode: 'ADD',
      },
    );

    const flow4 = this.add.particles(
      1144 - 1067,
      285 - 120,
      'flares',
      {
        frame: 'blue',
        color: [0x70e1fc],
        lifespan: 4000,
        angle: { min: -269, max: -271 },
        scale: { start: 0.07, end: 0.01, ease: 'sine.out' },
        speed: { min: 40, max: 10 },
        advance: 1000,
        blendMode: 'ADD',
      },
    );

    const flow5 = this.add.particles(
      1125 - 1067,
      280 - 120,
      'flares',
      {
        frame: 'blue',
        color: [0x70e1fc],
        lifespan: 3000,
        angle: { min: -269, max: -271 },
        scale: { start: 0.07, end: 0.01, ease: 'sine.out' },
        speed: { min: 40, max: 10 },
        advance: 1000,
        blendMode: 'ADD',
      },
    );

    const flow6 = this.add.particles(
      1110 - 1067,
      250 - 120,
      'flares',
      {
        frame: 'blue',
        color: [0x70e1fc],
        lifespan: 2000,
        angle: { min: -269, max: -271 },
        scale: { start: 0.05, end: 0.01, ease: 'sine.out' },
        speed: { min: 40, max: 10 },
        advance: 1000,
        blendMode: 'ADD',
      },
    );

    const summonPlaceWrapper = this.add.container();

    this.summonPlace
      .setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, summonLocationBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, summonLocationBtn);
      }).on('pointerdown', () => {
        this.emit('click', 'summon');
      });
    summonPlaceWrapper.add(this.summonPlace);
    summonPlaceWrapper.add(flow1);
    summonPlaceWrapper.add(flow2);
    summonPlaceWrapper.add(flow3);
    summonPlaceWrapper.add(flow4);
    summonPlaceWrapper.add(flow5);
    summonPlaceWrapper.add(flow6);

    summonLocationBtnContainer.add(summonLocationBtn);
    summonLocationBtnContainer.add(summonLocationBtnText);

    summonLocationContainer.add(summonPlaceWrapper);
    summonLocationContainer.add(summonLocationBtnContainer);

    this.tweens.add({
      targets: summonPlaceWrapper,
      y: { from: 0, to: 10 },
      ease: Phaser.Math.Easing.Sine.InOut,
      duration: 3000,
      repeat: -1,
      yoyo: true,
    });

    const racingStadiumContainer = this.add.container(437, 264);
    this.raceStadium = this.add
      .image(0, 0, 'racing_stadium')
      .setOrigin(0);
    const racingStadiumBtnContainer = this.add.container(640, 150);
    const racingStadiumBtn = this.add.image(0, 0, 'btn_sign').setOrigin(0.5);
    const racingStadiumBtnText = this.add
      .text(0, 0, 'Racing', {
        fontSize: '22px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5);

    this.raceStadium
      .setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, racingStadiumBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, racingStadiumBtn);
      })
      .on('pointerdown', () => {
        this.emit('click', 'racing');
      });

    racingStadiumBtnContainer.add(racingStadiumBtn);
    racingStadiumBtnContainer.add(racingStadiumBtnText);
    racingStadiumContainer.add(this.raceStadium);
    racingStadiumContainer.add(racingStadiumBtnContainer);

    const coopContainer = this.add.container(108, 318);
    this.chickenCoop = this.add.image(0, 0, 'chicken_coop').setOrigin(0);
    const coopBtnContainer = this.add.container(70, 130);
    const coopBtn = this.add.image(0, 0, 'btn_sign').setOrigin(0.5);
    const coopBtnText = this.add
      .text(0, 0, 'Breeding', {
        fontSize: '22px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5);

    this.chickenCoop
      .setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, coopBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, coopBtn);
      }).on('pointerdown', () => {
        this.emit('click', 'breeding');
      });

    coopBtnContainer.add(coopBtn);
    coopBtnContainer.add(coopBtnText);
    coopContainer.add(this.chickenCoop);
    coopContainer.add(coopBtnContainer);

    const coinContainer1 = this.add.container(1770, 66);
    const coinBg1 = this.add.image(0, 0, 'coin_1').setOrigin(0.5);
    this.jewelText = this.add
      .text(50, 0, '-', {
        fontSize: '26px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(1, 0.5);
    coinContainer1.add(coinBg1);
    coinContainer1.add(this.jewelText);

    const coinContainer2 = this.add.container(1500, 66);
    const coinBg2 = this.add.image(0, 0, 'coin_2').setOrigin(0.5);
    this.bawkText = this.add
      .text(50, 0, '-', {
        fontSize: '26px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(1, 0.5);
    coinContainer2.add(coinBg2);
    coinContainer2.add(this.bawkText);

    const buttonContainer1 = this.add.container(1787, 1025);
    this.zoomInBtn = this.add
      .image(-12, 0, 'zoom_in')
      .setOrigin(1, 0.5);

    this.zoomInBtn
      .setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, this.zoomInBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, this.zoomInBtn);
      })
      .on('pointerdown', () => {
        this.onFullScreen();
      });

    this.zoomOutBtn = this.add
      .image(-12, 0, 'zoom_out')
      .setOrigin(1, 0.5);

    this.zoomOutBtn
      .setInteractive({ cursor: 'pointer' })
      .setVisible(false)
      .on('pointerover', () => {
        addGlowEffect(this, this.zoomOutBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, this.zoomOutBtn);
      })
      .on('pointerdown', () => {
        this.onFullScreen();
      });

    const settingBtn = this.add.image(12, 0, 'setting').setOrigin(0, 0.5);

    settingBtn
      .setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, settingBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, settingBtn);
      })
      .on('pointerdown', () => {
        this.emit('click', 'setting');
        if (this.isDay) {
          this.toNight();
        } else {
          this.toDay();
        }
      });

    buttonContainer1.add(this.zoomInBtn);
    buttonContainer1.add(this.zoomOutBtn);
    buttonContainer1.add(settingBtn);

    const buttonContainer2 = this.add.container(dimensions.width / 2, 960);

    const summonContainer = this.add.container(-220, 0);
    const summonBtn = this.add.image(0, 0, 'gacha_summon').setOrigin(0.5);

    summonBtn.setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, summonBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, summonBtn);
      })
      .on('pointerdown', () => {
        this.emit('click', 'gacha_summon');
      });

    const summonBtnText = this.add
      .text(0, 63, 'Gacha Summon', {
        fontSize: '20px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5);
    summonContainer.add(summonBtn);
    summonContainer.add(summonBtnText);

    const supportCardContainer = this.add.container(0, 0);
    const supportCardBtn = this.add.image(0, 0, 'support_cards').setOrigin(0.5);

    supportCardBtn.setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, supportCardBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, supportCardBtn);
      })
      .on('pointerdown', () => {
        this.emit('click', 'support_card');
      });

    const supportCardBtnText = this.add
      .text(0, 63, 'Support Cards', {
        fontSize: '20px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5);
    supportCardContainer.add(supportCardBtn);
    supportCardContainer.add(supportCardBtnText);

    const myChickensContainer = this.add.container(220, 0);
    const myChickenBtn = this.add.image(0, 0, 'my_chickens').setOrigin(0.5);

    myChickenBtn
      .setInteractive({ cursor: 'pointer' })
      .on('pointerover', () => {
        addGlowEffect(this, myChickenBtn);
      })
      .on('pointerout', () => {
        removeGlowEffect(this, myChickenBtn);
      })
      .on('pointerdown', () => {
        this.emit('click', 'chickens');
      });
    const myChickenBtnText = this.add
      .text(0, 63, 'My Chickens', {
        fontSize: '20px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5);
    myChickensContainer.add(myChickenBtn);
    myChickensContainer.add(myChickenBtnText);

    buttonContainer2.add(summonContainer);
    buttonContainer2.add(supportCardContainer);
    buttonContainer2.add(myChickensContainer);

    this.add.particles(
      480,
      390,
      'flares',
      {
        frame: 'white',
        color: [0xfacc22, 0xf54800, 0xf83000, 0x9f0404, 0x000000],
        lifespan: 600,
        angle: { min: -100, max: -80 },
        scale: { start: 0.45, end: 0.2, ease: 'sine.out' },
        speed: { min: 100, max: 200 },
        advance: 1000,
        blendMode: 'ADD',
      },
    );

    this.add.particles(
      765,
      370,
      'flares',
      {
        frame: 'white',
        color: [0xfacc22, 0xf54800, 0xf83000, 0x9f0404, 0x000000],
        lifespan: 500,
        angle: { min: -100, max: -80 },
        scale: { start: 0.42, end: 0.2, ease: 'sine.out' },
        speed: { min: 100, max: 200 },
        advance: 1000,
        blendMode: 'ADD',
      },
    );

    this.overLayer = this.add
      .rectangle(
        0,
        0,
        this.game.scale.gameSize.width,
        this.game.scale.gameSize.height,
        0x000000,
      )
      .setOrigin(0, 0)
      .setAlpha(0.3)
      .setInteractive()
      .on('pointerdown', () => {
        if (this.cardDialog?.visible) {
          this.cardDialog.hide();
        }
      })
      .setVisible(false);
  }

  toDay() {
    this.sky.setTint();
    this.skyNights.forEach((sky) => {
      sky.setAlpha(0);
    });
    this.clouds.forEach((cloud) => {
      cloud.setTint();
    });
    this.mountain.setTint();
    this.hills.forEach((hill) => {
      hill.setTint();
    });
    this.trees.setTint();
    this.hence2.setTint();
    this.grass.setTint();
    this.stoneYard.setTint();
    this.barn.setTint();
    this.raceStadium.setTint();
    this.chickenCoop.setTint();
    this.summonPlace.setTint();
    this.isDay = true;
  }

  toNight() {
    this.sky.setTint(0x000000, 0x000000, 0x363a50, 0x363a50);
    this.skyNights.forEach((sky) => {
      sky.setAlpha(0.2);
    });
    this.clouds.forEach((cloud) => {
      cloud.setTint(0x161a30);
    });

    this.mountain.setTint(0x060a10);

    this.hills.forEach((hill) => {
      hill.setTint(0x161a30);
    });

    this.trees.setTint(0x464a60);

    this.hence2.setTint(0x969ac0);

    this.grass.setTint(0x969ac0);

    this.stoneYard.setTint(0x969ac0);

    this.barn.setTint(0x969ac0);

    this.raceStadium.setTint(0x969ac0);

    this.chickenCoop.setTint(0x969ac0);

    this.summonPlace.setTint(0x969ac0);

    this.isDay = false;
  }

  setJewelsBalance(value: number) {
    this.jewelText?.setText(`${value}`);
  }

  setBawkBalance(value: number) {
    this.bawkText?.setText(`${value}`);
  }

  showOverlayer(visible = true) {
    this.overLayer?.setVisible(visible);
  }

  onSetTrainingPartners(trainingPartners: any, trainingPartnersCount: number, trainingPartnersTotalCount: number) {
    this.trainingPartners = trainingPartners;
    this.trainingPartnersCount = trainingPartnersCount;
    this.trainingPartnersTotalCount = trainingPartnersTotalCount;

    if (this.cardDialog) {
      this.cardDialog.updateTraingingPartners();
    } else {
      this.cardDialog = new SupportCardsDialog(
        this,
        120,
        150,
      );
    }
  }

  onDestroy() {
    if (this.cardDialog) {
      this.cardDialog.destroy();
      this.cardDialog = null;
    }
  }

  onFullScreen() {
    const { isFullscreen } = this.scale;
    this.zoomInBtn.visible = isFullscreen;
    this.zoomOutBtn.visible = !isFullscreen;
    if (isFullscreen) {
      this.scale.stopFullscreen();
    } else {
      this.scale.startFullscreen();
    }
  }
}
