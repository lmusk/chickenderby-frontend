import { SceneName } from 'src/game/data/sceneNames';
import assets from '../../data/assets';
import dimensions from '../../data/dims';
import { CustomScaledScene } from '../CustomScaledScene';

const cardNames = [
  'HenriettaHentertainer_Talent_S',
  'HenriettaHentertainer_Talent_Rs',
  'HenriettaHentertainer_Talent_SRs',
  'KungPowline_Cluck_S',
  'KungPowline_Cluck_Rs',
  'KungPowline_Cluck_SRs',
  'Robin_Intelligence_S',
  'Robin_Intelligence_Rs',
  'Robin_Intelligence_SRs',
  'LenoraLongbeak_Intelligence_S',
  'LenoraLongbeak_Intelligence_Rs',
  'IdiaCratic_Speed_SRs',
  'MotherFlocklear_Stamina_S',
  'MotherFlocklear_Stamina_Rs',
  'MotherFlocklear_Stamina_SRs',
  'QuoteQuake_Star_Rs',
  'Sgt_Freedom_Star_SRs',
  'MaceHendu_Star_S',
  'MaceHendu_Star_Rs',
  'MaceHendu_Star_SRs',
  'Chickpea_Speed_S',
  'Chickpea_Speed_Rs',
  'Chickpea_Speed_SRs',
  'Drifta_Speed_S',
  'Drifta_Speed_SRs',
  'JessicaGlade_Cluck_S',
  'JessicaGlade_Cluck_SRs',
  'VivienneVendetta_Talent_S',
  'BlackHawk_Talent_SRs',
  'AthenaReign_Cluck_S',
  'AthenaReign_Cluck_Rs',
  'AthenaReign_Cluck_SRs',
  'VelmaTalon_Stamina_S',
  'VelmaTalon_Stamina_Rs',
  'VelmaTalon_Stamina_SRs',
  'AirDancer_Speed_S',
  'AirDancer_Speed_SRs',
  'BloodeyedBetty_Talent_S',
  'MaNiacal_Talent_SRs',
  'AnnieTak_Stamina_S',
  'AnnieTak_Stamina_SRs',
];

const rarityNames = [
  'RS',
  'S',
  'SRS',
];

const specialityNames = [
  'Cluck',
  'Intelligence',
  'Speed',
  'Stamina',
  'Star',
  'Talent',
];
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

    // card;
    for (let i = 0; i < cardNames.length; i += 1) {
      this.load.image(cardNames[i], `assets/world-map/cards/${i + 1}.png`);
    }
    // rarity
    for (const rarityName of rarityNames) {
      this.load.image(rarityName, `assets/world-map/rarity-icons/${rarityName}.png`);
    }
    // speciality
    for (const specialityName of specialityNames) {
      this.load.image(specialityName, `assets/world-map/speciality-icons/${specialityName}.png`);
    }

    // flares
    this.load.atlas('flares', 'assets/world-map/sprite/flares.png', 'assets/world-map/sprite/flares.json');

    // for (const sprite of sprites.JPGs) {
    //   const fullPath = `${sprites.pathPrefix + sprite}.jpg`;
    //   this.load.image(sprite, fullPath);
    // }

    // const { sounds } = assets;
    // for (const sound of sounds.list) {
    //   const fullPath = `${sounds.pathPrefix + sound}.ogg`;
    //   this.load.audio(sound, fullPath);
    // }

    // const { spriteSheets } = assets;
    // for (const sheet of spriteSheets.list) {
    //   this.load.multiatlas(
    //     sheet,
    //     `${spriteSheets.pathPrefix + sheet}.json`,
    //     spriteSheets.pathPrefix,
    //   );
    // }
  }

  create() {
    this.startScene(SceneName.WorldMapScene);
  }
}
