import { SceneName } from 'src/game/data/sceneNames';
import assets from '../../data/assets';
import dimensions from '../../data/dims';
import { CustomScaledScene } from '../CustomScaledScene';

export class WorldMapBootScene extends CustomScaledScene {
  constructor() {
    super({ key: SceneName.WorldMapBootScene });
  }

  preload() {
    const logo = this.add.sprite(
      dimensions.gameWidth / 2,
      dimensions.gameHeight / 2 - 100,
      'logo',
    );
    logo.setOrigin(0.5, 0.5);
    const loadingBg = this.add.sprite(
      dimensions.gameWidth / 2,
      dimensions.gameHeight / 2 + 100,
      'preload_bar_bg',
    );
    loadingBg.setOrigin(0.5, 0.5);

    const progress = this.add.graphics();
    this.load.on('progress', (value: number) => {
      progress.clear();
      progress.fillStyle(0xffde00, 1);
      progress.fillRect(
        loadingBg.x - loadingBg.width * 0.5 + 20,
        loadingBg.y - loadingBg.height * 0.5 + 10,
        540 * value,
        25,
      );
    });

    const { sprites } = assets;
    for (const sprite of sprites.PNGs) {
      const fullPath = `${sprites.pathPrefix}sprite/${sprite}.png`;
      this.load.image(sprite, fullPath);
    }

    for (const sprite of sprites.JPGs) {
      const fullPath = `${sprites.pathPrefix + sprite}.jpg`;
      this.load.image(sprite, fullPath);
    }

    const { sounds } = assets;
    for (const sound of sounds.list) {
      const fullPath = `${sounds.pathPrefix + sound}.ogg`;
      this.load.audio(sound, fullPath);
    }

    const { spriteSheets } = assets;
    for (const sheet of spriteSheets.list) {
      this.load.multiatlas(
        sheet,
        `${spriteSheets.pathPrefix + sheet}.json`,
        spriteSheets.pathPrefix,
      );
    }

    const { spines } = assets;
    for (const spine of spines.list) {
      this.load.spineBinary(`${spine}-data`, `${spines.pathPrefix + spine}.skel`);
      this.load.spineAtlas(`${spine}-atlas`, `${spines.pathPrefix + spine}.atlas`);
    }

    this.load.spineBinary(
      'ChickenDerby_Animation-Skel',
      '/assets/chicken/spine/ChickenDerby_Animation.skel',
    );
    this.load.spineAtlas(
      'ChickenDerby_Animation-Atlas',
      '/assets/chicken/spine/ChickenDerby_Animation.atlas',
    );
  }

  create() {
    this.startScene(SceneName.WorldMapScene);
  }
}
