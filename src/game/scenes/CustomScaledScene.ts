import dimensions from '../data/dims';
import { BaseScene } from './BaseScene';

export class CustomScaledScene extends BaseScene {
  superGrp: Phaser.GameObjects.Container;

  gameGrp: Phaser.GameObjects.Container;

  gameScale: number;

  create() {
    this.setGameScale();

    this.superGrp = this.add.container();
    this.gameGrp = this.add.container();
    this.superGrp.add(this.gameGrp);

    this.createEnvironment();

    this.setPositions();

    // this.scale.on('resize', this.gameResized, this);

    this.gameResized();
  }

  createEnvironment() {
    //
  }

  setPositions() {
    this.superGrp.setScale(this.gameScale);
    this.gameGrp.x = (this.game.canvas.width / this.gameScale - dimensions.gameWidth) / 2;
    this.gameGrp.y = (this.game.canvas.height / this.gameScale - dimensions.gameHeight) / 2;
  }

  setGameScale() {
    const scaleX = dimensions.fullWidth / dimensions.gameWidth;
    const scaleY = dimensions.fullHeight / dimensions.gameHeight;

    this.gameScale = (scaleX < scaleY) ? scaleX : scaleY;

    dimensions.actualWidth = this.game.canvas.width / this.gameScale;
    dimensions.actualHeight = this.game.canvas.height / this.gameScale;

    dimensions.leftOffset = -(dimensions.actualWidth - dimensions.gameWidth) / 2;
    dimensions.rightOffset = dimensions.gameWidth - dimensions.leftOffset;
    dimensions.topOffset = -(dimensions.actualHeight - dimensions.gameHeight) / 2;
    dimensions.bottomOffset = dimensions.gameHeight - dimensions.topOffset;
  }

  switchMode(isPortrait: boolean) {
    dimensions.isPortrait = isPortrait;
    dimensions.isLandscape = !isPortrait;

    // let mode = {
    //   gameWidth: 1080,
    //   gameHeight: 1920,
    // };

    // if (dimensions.isLandscape) {
    const mode = {
      gameWidth: 1687,
      gameHeight: 1080,
    };
    // }

    dimensions.gameWidth = mode.gameWidth;
    dimensions.gameHeight = mode.gameHeight;
  }

  gameResized(windoWidth: number = window.innerWidth, windowHeight: number = window.innerHeight) {
    dimensions.fullWidth = Math.ceil(windoWidth);
    dimensions.fullHeight = Math.ceil(windowHeight);

    if (this.game.canvas.width === dimensions.fullWidth && this.game.canvas.height === dimensions.fullHeight) {
      return;
    }

    this.switchMode(dimensions.isPortrait);

    this.game.scale.setGameSize(dimensions.fullWidth, dimensions.fullHeight);

    this.game.canvas.style.width = `${dimensions.fullWidth}px`;
    this.game.canvas.style.height = `${dimensions.fullHeight}px`;

    this.game.scale.updateBounds();
    this.game.scale.refresh();

    this.setGameScale();
    this.setPositions();
  }
}
