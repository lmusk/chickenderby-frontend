import { SceneName } from 'src/game/data/sceneNames';
// import assets from '../../data/assets';
// import dimensions from '../../data/dims';
import { CustomScaledScene } from '../CustomScaledScene';

export class SummonBootScene extends CustomScaledScene {
  constructor() {
    super({ key: SceneName.SummonBootScene });
  }

  preload() {
    const logo = this.add.sprite(
      2156 / 2,
      1080 / 2 - 100,
      'logo',
    );
    logo.setOrigin(0.5, 0.5);
    const loadingBg = this.add.sprite(
      2156 / 2,
      1080 / 2 + 100,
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

    // flares
    this.load.atlas('flares', 'assets/world-map/sprite/flares.png', 'assets/world-map/sprite/flares.json');

    this.load.image('SUMMON_BG', 'assets/summon/images/BG.png');
    this.load.image('SUMMON_FG_1', 'assets/summon/images/FG_1.png');
    this.load.image('SUMMON_FG_2', 'assets/summon/images/FG_2.png');
    this.load.image('SUMMON_MG_1', 'assets/summon/images/MG_1.png');
    this.load.image('SUMMON_MG_2', 'assets/summon/images/MG_2.png');
    this.load.image('SUMMON_MG_3', 'assets/summon/images/MG_3.png');
    this.load.image('SUMMON_MG_4', 'assets/summon/images/MG_4.png');
    this.load.image('SUMMON_MG_5', 'assets/summon/images/MG_5.png');
    this.load.image('SUMMON_MG_6', 'assets/summon/images/MG_6.png');
    this.load.image('SUMMON_MG_7', 'assets/summon/images/MG_7.png');
    this.load.image('SUMMON_MG_8', 'assets/summon/images/MG_8.png');
    this.load.image('SUMMON_MG_9', 'assets/summon/images/MG_9.png');
    this.load.image('SUMMON_MG_10', 'assets/summon/images/MG_10.png');
    this.load.image('placeholder', 'assets/summon/images/1x1.png');

    this.load.audio('summonBackground', 'assets/summon/sounds/background.ogg');
    this.load.audio('summonCard1', 'assets/summon/sounds/card_1.ogg');
    this.load.audio('summonCard10', 'assets/summon/sounds/card_10.ogg');
    this.load.audio('summonClick', 'assets/summon/sounds/click.ogg');
    this.load.audio('summonHover', 'assets/summon/sounds/hover.ogg');
    this.load.audio('summonSmoke1', 'assets/summon/sounds/smoke_1.ogg');
    this.load.audio('summonSmoke2', 'assets/summon/sounds/smoke_2.ogg');
    this.load.audio('summonSmoke3', 'assets/summon/sounds/smoke_3.ogg');
    this.load.audio('summonSmoke4', 'assets/summon/sounds/smoke_4.ogg');
    this.load.audio('summon1', 'assets/summon/sounds/summon_1.ogg');
    this.load.audio('summon10', 'assets/summon/sounds/summon_10.ogg');

    this.load.spineBinary(
      'Summon_Button-skel',
      '/assets/summon/spine/button/Button.skel',
    );
    this.load.spineAtlas(
      'Summon_Button-atlas',
      '/assets/summon/spine/button/Button.atlas',
    );

    this.load.spineBinary(
      'ClickEffect-skel',
      '/assets/summon/spine/button/ClickEffect.skel',
    );
    this.load.spineAtlas(
      'ClickEffect-atlas',
      '/assets/summon/spine/button/ClickEffect.atlas',
    );

    this.load.spineBinary(
      'Summon_Card-skel',
      '/assets/summon/spine/card/Card.skel',
    );
    this.load.spineAtlas(
      'Summon_Card-atlas',
      '/assets/summon/spine/card/Card.atlas',
    );

    this.load.spineBinary(
      'Summon_FX-skel',
      '/assets/summon/spine/summon/Summon_FX.skel',
    );
    this.load.spineAtlas(
      'Summon_FX-atlas',
      '/assets/summon/spine/summon/Summon_FX.atlas',
    );

    this.load.spineBinary(
      'Meteorite-skel',
      '/assets/summon/spine/meteorite/Meteorite.skel',
    );
    this.load.spineAtlas(
      'Meteorite-atlas',
      '/assets/summon/spine/meteorite/Meteorite.atlas',
    );
  }

  create() {
    this.startScene(SceneName.SummonScene);
  }
}
