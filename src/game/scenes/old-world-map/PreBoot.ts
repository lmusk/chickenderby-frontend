import { SceneName } from 'src/game/data/sceneNames';
import assets from '../../data/assets';
import { BaseScene } from '../BaseScene';

export class WorldMapPreBootScene extends BaseScene {
  webFontLoaded: boolean;

  constructor() {
    super({ key: SceneName.WorldMapPreBootScene });
  }

  init() {
    //  Inject our CSS
    const element = document.createElement('style');
    document.head.appendChild(element);
    const { sheet } = element;

    const { fonts } = assets;
    for (const font of fonts.ttfs) {
      const styles = `@font-face { font-family: ${font}; src: url("assets/fonts/${font}.ttf") format("truetype"); }\n`;
      sheet.insertRule(styles, 0);
    }
    for (const font of fonts.otfs) {
      const styles = `@font-face { font-family: ${font}; src: url("assets/fonts/${font}.otf") format("opentype"); }\n`;
      sheet.insertRule(styles, 0);
    }

    this.webFontLoaded = false;
  }

  preload() {
    this.load.image('logo', '/assets/world-map/loading/logo.png');
    this.load.image('preload_bar_bg', '/assets/world-map/loading/preload_bar_bg.png');
  }

  create() {
    // const allFonts = assets.fonts.ttfs.concat(assets.fonts.otfs);

    // if (allFonts.length <= 0) {
    //   this.webFontLoaded = true;
    //   this.goToBoot();
    // } else {
    //   window.WebFont.load({
    //     custom: {
    //       families: allFonts,
    //     },
    //     active: () => {
    //       this.webFontLoaded = true;
    //       this.goToBoot();
    //     },
    //   });
    // }
    this.goToBoot();
  }

  goToBoot() {
    this.startScene(SceneName.WorldMapBootScene);
  }
}
