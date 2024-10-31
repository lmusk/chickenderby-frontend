import { SpineGameObject } from '@esotericsoftware/spine-phaser';
import { SceneName } from 'src/game/data/sceneNames';
import Chicken from 'src/game/objects/Chicken';
import DecorBuilding from 'src/game/objects/Decor-Building';
import Button from '../../objects/Button';
import dims from '../../data/dims';
import dimensions from '../../data/dimensions';
import Building from '../../objects/Building';
import { CustomScaledScene } from '../CustomScaledScene';

export class WorldMapScene extends CustomScaledScene {
  constructor() {
    super({ key: SceneName.WorldMapScene });
  }

  initialised: boolean;

  isLargeScreen: boolean;

  isWideScreen: boolean;

  allowInputEvents: boolean;

  isFullScreen: boolean;

  bg: Phaser.GameObjects.TileSprite;

  track: Building;

  chickenDerbyBoard: Building;

  tree1: DecorBuilding;

  tree2: DecorBuilding;

  tree3: DecorBuilding;

  pyramid1: DecorBuilding;

  pyramid2: DecorBuilding;

  hotAirBalloon: DecorBuilding;

  woodenChicken: DecorBuilding;

  lightBulb: DecorBuilding;

  chickensBG: DecorBuilding;

  chickens: Building;

  trackOwnership: Building;

  marketplace: Building;

  racing: Building;

  teams: Building;

  breeding: Building;

  rocket: DecorBuilding;

  metaverse: Building;

  fusionLab: Building;

  customization: Building;

  highlightedBuilding: Building;

  sunRays1: SpineGameObject;

  sunRays2: SpineGameObject;

  sunRays3: SpineGameObject;

  inputBG: Phaser.GameObjects.Rectangle;

  fullScreenBtn: Button;

  chickenItems: Chicken[] = [];

  init() {
    this.initialised = false;
    this.allowInputEvents = true;
  }

  create() {
    super.create();

    this.onChangeSize(true, true, window.innerWidth, window.innerHeight);
  }

  createEnvironment() {
    this.inputBG = this.add.rectangle(
      0,
      0,
      100,
      100,
      0xffffff,
      0,
    );
    this.inputBG.setOrigin(0.5, 0.5);
    this.inputBG.setInteractive().on('pointerdown', this.showClickFX, this);
    this.gameGrp.add(this.inputBG);

    this.bg = this.add.tileSprite(0, 0, 0, 0, 'bg_tile');
    this.bg.setOrigin(0, 0);
    this.gameGrp.add(this.bg);

    let buildingCount = 1;

    this.track = new Building(
      this,
      'publicRacing',
      dimensions.width + 20,
      -40,
      'RM_Public_Racing',
      buildingCount,
    );
    this.track.inputSprite.setOrigin(1, 0);
    this.track.init(true, true, 'RM_Public_Racing', -975, -25);
    buildingCount += 1;

    this.tree1 = new DecorBuilding(
      this,
      dimensions.width / 2 + 70 - 40,
      -25,
      'RM_Tree_1',
    );

    this.tree2 = new DecorBuilding(
      this,
      dimensions.width / 2 + 70 + 15,
      30,
      'RM_Tree_1',
    );

    this.tree3 = new DecorBuilding(this, 388, 5, 'RM_Tree_1');

    this.tree1.updateInputSpriteScale(0.75);
    this.tree2.updateInputSpriteScale(0.72);
    this.tree3.updateInputSpriteScale(0.7);

    this.pyramid1 = new DecorBuilding(this, 160, 80, 'RM_4');

    this.pyramid2 = new DecorBuilding(this, 53, 220, 'RM_3');

    this.hotAirBalloon = new DecorBuilding(this, 103, 100, 'RM_5');

    this.chickenDerbyBoard = new Building(
      this,
      'board',
      dimensions.width / 2,
      150,
      'RM_Chicken_Derby',
      buildingCount,
    );
    this.chickenDerbyBoard.init(true, true, 'RM_Chicken_Derby', 24, -13);
    buildingCount += 1;

    this.chickensBG = new DecorBuilding(
      this,
      dimensions.width / 2 - 165,
      dimensions.height / 2 - 140,
      'RM_Talents_BG',
    );

    this.chickens = new Building(
      this,
      'chickens',
      dimensions.width / 2 - 50,
      dimensions.height / 2 - 160,
      'RM_Chickens',
      buildingCount,
    );
    this.chickens.init(true, true, 'RM_Chickens', 30, 29);
    buildingCount += 1;

    this.chickensBG.updatePosition(
      this.chickensBG.x + 30,
      (this.chickensBG.y += this.chickens.inputSprite.displayHeight * 0.5 - 49),
    );

    // this.trackOwnership = new Building(
    //   this,
    //   'trackOwnership',
    //   dimensions.width / 2 + 330,
    //   dimensions.height / 2 - 140,
    //   'RM_Track Ownership',
    //   buildingCount,
    // );
    // this.trackOwnership.init(true, true, 'RM_Track_Ownership', 2, 50);
    // buildingCount += 1;

    // this.marketplace = new Building(
    //   this,
    //   'marketplace',
    //   dimensions.width / 2 + 65,
    //   dimensions.height / 2 + 190,
    //   'RM_Marketplace',
    //   buildingCount,
    // );
    // this.marketplace.init(true, true, 'RM_Marketplace', -20, 10);
    // this.marketplace.updateInputSpriteScale(1.16);
    // buildingCount += 1;

    this.racing = new Building(
      this,
      'racing',
      dimensions.width / 2 + 780,
      dimensions.height / 2 + 130,
      'RM_Stadium',
      buildingCount,
    );
    this.racing.init(true, true, 'RM_Stadium', -8, 12);
    buildingCount += 1;

    // this.teams = new Building(
    //   this,
    //   'teams',
    //   dimensions.width / 2 + 400,
    //   dimensions.height / 2 + 360,
    //   'RM_Teams',
    //   buildingCount,
    // );
    // this.teams.init(true, true, 'RM_Teams', -180, -185);
    // buildingCount += 1;

    // this.breeding = new Building(
    //   this,
    //   'breading',
    //   dimensions.width / 2 - 340,
    //   dimensions.height / 2 + 340,
    //   'RM_Breeding',
    //   buildingCount,
    // );
    // this.breeding.init(true, true, 'RM_Breeding', 12, 32);
    // buildingCount += 1;

    this.rocket = new DecorBuilding(
      this,
      dimensions.width / 2 - 450,
      dimensions.height / 2 - 360,
      'RM_2',
    );

    this.metaverse = new Building(
      this,
      'metaverse',
      dimensions.width / 2 - 670,
      dimensions.height / 2 - 305,
      'RM_Metaverse',
      buildingCount,
    );
    this.metaverse.init(true, true, 'RM_Metaverse', 49, 16);
    buildingCount += 1;

    this.woodenChicken = new DecorBuilding(this, 107, 435, 'RM_1');

    this.lightBulb = new DecorBuilding(this, 485, 340, 'RM_6');

    // this.fusionLab = new Building(
    //   this,
    //   'fusion',
    //   dimensions.width / 2 - 390,
    //   dimensions.height / 2 - 40,
    //   'RM_Fusion_lab',
    //   buildingCount,
    // );
    // this.fusionLab.init(true, true, 'RM_Fusion_lab', -255, -302);
    // buildingCount += 1;

    // this.customization = new Building(
    //   this,
    //   'customization',
    //   dimensions.width / 2 - 755,
    //   dimensions.height / 2 + 140,
    //   'RM_Customization',
    //   buildingCount,
    // );
    // this.customization.init(true, true, 'RM_Customization', -1, 62);
    // buildingCount += 1;

    this.fullScreenBtn = new Button(this);
    this.fullScreenBtn.addInteractivity(this.onFullScreen, this);
    this.fullScreenBtn.setDepth(15);
    this.fullScreenBtn.updatePosition(1769 - 55, 1080 - 55);
    this.gameGrp.add(this.fullScreenBtn);

    this.track.addSFX('Public_racing');
    // this.marketplace.addSFX('Marketplace');
    // this.customization.addSFX('Customization');
    this.racing.addSFX('Racing');
    // this.fusionLab.addSFX('Fusion_lab');
    this.metaverse.addSFX('Metaverse');
    // this.breeding.addSFX('Breeding');

    this.addSunRays();

    this.gameGrp.sendToBack(this.inputBG);
    this.initialised = true;
  }

  onFullScreen() {
    this.isFullScreen = !this.isFullScreen;

    if (this.isFullScreen) {
      this.fullScreenBtn.updateIcon('sheet-decors', 'Zoom_Out_icon');
      this.scale.startFullscreen();
    } else {
      this.fullScreenBtn.updateIcon('sheet-decors', 'Zoom_In_icon');
      this.scale.stopFullscreen();
    }

    this.onChangeSize(this.isLargeScreen, this.isWideScreen, window.innerWidth, window.innerHeight);
  }

  showClickFX(pointer: Phaser.Input.Pointer) {
    if (!this.allowInputEvents) return;

    const clickFX = this.add.spine(
      pointer.x,
      pointer.y + 65,
      'ClickEffect-data',
      'ClickEffect-atlas',
    );

    clickFX.setDepth(5);
    clickFX.animationState.setAnimation(0, 'Click_Animation', false);
  }

  addSunRays() {
    this.sunRays1 = this.getSunRay();
    const sr1Tween = this.moveSunRay(this.sunRays1, 0, dimensions.height * 0.2);
    sr1Tween.seek(3000 * 8);

    this.sunRays2 = this.getSunRay();
    const sr2Tween = this.moveSunRay(
      this.sunRays2,
      dimensions.height * 0.45,
      dimensions.height * 0.55,
    );
    sr2Tween.seek(30000 * 8);

    this.sunRays3 = this.getSunRay();
    const sr3Tween = this.moveSunRay(
      this.sunRays3,
      dimensions.height * 0.8,
      dimensions.height + 200,
    );
    sr3Tween.seek(16000 * 8);
  }

  moveSunRay(sunRay: SpineGameObject, yMin: number, yMax: number) {
    const startX = Phaser.Math.Between(-200, -350);
    const startY = Phaser.Math.Between(yMin, yMax);
    sunRay.x = startX;
    sunRay.y = startY;

    const t = this.tweens.add({
      targets: sunRay,
      x: { from: startX, to: dimensions.width + 200 },
      ease: Phaser.Math.Easing.Linear,
      duration: Phaser.Math.Between(32000 * 8, 38000 * 8),
      onComplete: () => {
        this.moveSunRay(sunRay, yMin, yMax);
      },
    });

    return t;
  }

  getSunRay() {
    const sunRays = this.add.spine(
      dimensions.width / 2,
      dimensions.height + 100,
      'WorldMap_Sun_Effect-data',
      'WorldMap_Sun_Effect-atlas',
    );

    this.gameGrp.add(sunRays);
    // sunRays.setVisible(false);
    sunRays.setDepth(4);
    sunRays.animationState.setAnimation(0, 'Sun_Shining', true);

    return sunRays;
  }

  onBuildOver(building: Building) {
    if (!this.allowInputEvents) return;

    if (
      this.highlightedBuilding
      && this.highlightedBuilding.buildingID === building.buildingID
    ) {
      return;
    }
    if (this.highlightedBuilding) {
      this.onBuildOut(this.highlightedBuilding);
    }

    this.highlightedBuilding = building;
    building.select();
  }

  onBuildOut(building: Building) {
    if (!this.allowInputEvents) return;

    this.highlightedBuilding = null;
    building.unSelect();
  }

  onChangeSize(isLargerScreen: boolean, isWideScreen: boolean, width: number, height: number) {
    this.isLargeScreen = isLargerScreen;
    this.isWideScreen = isWideScreen;

    this.onChangeWindowSize(width, height);
  }

  onChangeWindowSize(width: number, height: number) {
    let windowWidth = width;
    let windowHeight = height;

    let ratio = 1;

    if (this.isLargeScreen && this.isWideScreen) {
      // hw 1557 / 996 - (1590 / 946 - 1478 / 946)
      ratio = 1.56;

      if (windowHeight >= 946) {
        windowHeight = 946;
        windowWidth = windowHeight * ratio;
      }
      if (windowWidth >= 1590) {
        windowWidth = 1590;
        windowHeight = windowWidth / ratio;
      }
    } else if (!this.isLargeScreen && !this.isWideScreen) {
      // hw 1000 / 640 -
      ratio = 1.5625;
      windowHeight *= 0.9;

      if (windowWidth > 1000) {
        windowWidth = 1000;
        windowHeight = windowWidth / ratio;
      }

      if (windowWidth < 1000) {
        windowWidth = width;
        windowHeight = windowWidth / ratio;
      }
    } else if (this.isLargeScreen) {
      // hw 1478 / 946 - 1557 / 996
      ratio = 1.56;

      if (windowWidth > 1557) {
        windowWidth = 1557;
        windowHeight = windowWidth / ratio;
      }

      if (windowWidth < 1478) {
        windowWidth = width;
        windowHeight = windowWidth / ratio;
      }
    } else if (this.isWideScreen) {
      // hw 2362 / 1080 - 1687 / 1080
      windowHeight *= 0.9;
      ratio = 2.03;
      windowWidth = windowHeight * ratio;
      if (windowWidth > 1300) {
        // windowHeight = 1000 / 1.5625;
        // windowWidth = windowHeight * 1.5625;
        windowWidth = 1300;
        windowHeight = windowWidth / 2.03;
      } else if (windowWidth < 1000) {
        windowWidth = width;
        windowHeight = windowWidth / 1.5625;
      }
    }

    this.gameResized(windowWidth, windowHeight);
  }

  setPositions() {
    if (!this.initialised) return;

    super.setPositions();

    this.inputBG.x = dims.gameWidth / 2;
    this.inputBG.y = dims.gameHeight / 2;
    this.inputBG.displayWidth = dims.actualWidth;
    this.inputBG.displayHeight = dims.actualHeight;

    const bgOffsetX = dims.actualWidth % 256;
    const bgOffsetY = dims.actualHeight % 256;

    this.bg.tilePositionX = bgOffsetX;
    this.bg.tilePositionY = bgOffsetY;
    this.bg.x = dims.leftOffset;
    this.bg.y = dims.topOffset;
    this.bg.width = dims.actualWidth;
    this.bg.height = dims.actualHeight;

    this.track.newAdjust(dims.gameWidth / 2 + 140, -dims.gameHeight / 2 - 40);
    this.chickenDerbyBoard.newAdjust(0, -dims.gameHeight / 2 + 150);
    this.chickens.newAdjust(-50, -160);
    // this.trackOwnership.newAdjust(330, -140);
    // this.marketplace.newAdjust(65, 190);
    this.racing.newAdjust(780, 130);
    // this.teams.newAdjust(400, 360);
    // this.breeding.newAdjust(-340, 340);
    this.metaverse.newAdjust(-670, -305);
    // this.fusionLab.newAdjust(-390, -40);
    // this.customization.newAdjust(-755, 140);
    this.tree1.newAdjust(30, -dims.gameHeight / 2 - 25);
    this.tree2.newAdjust(85, -dims.gameHeight / 2 + 30);
    this.tree3.newAdjust(-dims.gameWidth / 2 + 388, -dims.gameHeight / 2 + 5);
    this.pyramid1.newAdjust(-dims.gameWidth / 2 + 160 - 100, -dims.gameHeight / 2 + 80);
    this.pyramid2.newAdjust(-dims.gameWidth / 2 + 53 - 100, -dims.gameHeight / 2 + 220);
    this.hotAirBalloon.newAdjust(-dims.gameWidth / 2 + 103 - 100, -dims.gameHeight / 2 + 100);
    this.rocket.newAdjust(-450 - 100, -360);
    this.woodenChicken.newAdjust(-dims.gameWidth / 2 + 107 - 100, -dims.gameHeight / 2 + 435);
    this.lightBulb.newAdjust(-dims.gameWidth / 2 + 485 - 100, -dims.gameHeight / 2 + 340);

    this.fullScreenBtn.updatePosition(dims.rightOffset - 55, dims.bottomOffset - 55);
    this.fullScreenBtn.adjust();
  }

  onSetChickens(chickens: any[]) {
    const positions = [
      { x: 690, y: 580 },
      { x: 1390, y: 430, scaleX: -0.07 },
      { x: 1120, y: 650, scaleX: -0.07 },
      { x: 200, y: 800 },
      { x: 1370, y: 900, scaleX: -0.07 },
      { x: 570, y: 390 },
    ];

    for (const chickenItem of this.chickenItems) {
      chickenItem.chicken.destroy(true);
    }

    this.chickenItems = [];

    for (let i = 0; i < positions.length; i += 1) {
      const chicken = chickens[i];
      const position = positions[i];

      if (!chicken) {
        // eslint-disable-next-line no-continue
        continue;
      }

      const clothings = (chicken.chickenClothings || []).map(
        (entry) => entry.clothing,
      );

      const chickenObj = new Chicken(
        this,
        position.x,
        position.y,
        'Idle_Animation',
        0.07,
      );

      chickenObj.setAttributes(chicken, clothings);

      if (position.scaleX) {
        chickenObj.chicken.scaleX = position.scaleX;
      }

      this.chickenItems.push(chickenObj);
    }
  }

  onEnableEvents(enabled: boolean) {
    this.allowInputEvents = enabled;
  }
}
