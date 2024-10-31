/* eslint-disable no-restricted-syntax */
import { SceneName } from '../data/sceneNames';
import Chicken from '../objects/Chicken';
import { BaseScene } from './BaseScene';

export class ChickenScene extends BaseScene {
  chicken: any;

  static chickenInfo: any;

  constructor() {
    super({
      key: SceneName.ChickenScene,
    });
  }

  static setChickenInfo(chickenInfo) {
    this.chickenInfo = chickenInfo;
  }

  create() {
    this.chicken = new Chicken(this, 135, 235, 'Idle_Animation', 0.12);
    this.emit('ready');
  }

  preload() {
    // common (mostly ui)
    this.load.image('white_1x1', '/assets/common/ui/white_1x1.png');
    this.load.image('btn_green', '/assets/common/ui/btn_green.png');
    this.load.image('btn_red_back', '/assets/common/ui/btn_red_back.png');
    this.load.image('chicken_footprint_actvie', '/assets/common/ui/chicken_footprint_actvie.png');
    this.load.image('chicken_footprint', '/assets/common/ui/chicken_footprint.png');
    this.load.image('dlg_border', '/assets/common/ui/dlg_border.png');
    this.load.image('dlg_corner', '/assets/common/ui/dlg_corner.png');
    this.load.image('dlg_close', '/assets/common/ui/dlg_close.png');
    this.load.image('dlg_panel_border', '/assets/common/ui/dlg_panel_border.png');
    this.load.image('dlg_panel_corner', '/assets/common/ui/dlg_panel_corner.png');
    this.load.image('dlg_tab', '/assets/common/ui/dlg_tab.png');
    this.load.image('dlg_tab_active', '/assets/common/ui/dlg_tab_active.png');
    this.load.image('dlg_title_border', '/assets/common/ui/dlg_title_border.png');
    this.load.image('dlg_title_corner', '/assets/common/ui/dlg_title_corner.png');
    this.load.image('dlg_label_border', '/assets/common/ui/dlg_label_border.png');
    this.load.image('dlg_label_corner', '/assets/common/ui/dlg_label_corner.png');
    // cards (todo)
    this.load.image('card1', '/assets/common/cards/example_card.png');

    // chicken
    this.load.spineBinary(
      'ChickenDerby_Animation-Skel',
      '/assets/chicken/spine/ChickenDerby_Animation.skel',
    );
    this.load.spineAtlas(
      'ChickenDerby_Animation-Atlas',
      '/assets/chicken/spine/ChickenDerby_Animation.atlas',
    );
    (this.load as any).spritesheet('Amethyst', '/assets/chicken/images/chickenBackground/backgroundAmethyst.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Autumn', '/assets/chicken/images/chickenBackground/backgroundAutumn.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Flesh', '/assets/chicken/images/chickenBackground/backgroundFlesh.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Lava', '/assets/chicken/images/chickenBackground/backgroundLava.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Lilac', '/assets/chicken/images/chickenBackground/backgroundLilac.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Ocean', '/assets/chicken/images/chickenBackground/backgroundOcean.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Spring', '/assets/chicken/images/chickenBackground/backgroundSpring.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Stone', '/assets/chicken/images/chickenBackground/backgroundStone.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Summer', '/assets/chicken/images/chickenBackground/backgroundSummer.png', { frameWidth: 250, frameHeight: 250 });
    (this.load as any).spritesheet('Winter', '/assets/chicken/images/chickenBackground/backgroundWinter.png', { frameWidth: 250, frameHeight: 250 });
  }

  public setAttributes(attributes, clothings = []) {
    this.chicken.setAttributes(attributes, clothings);
    this.setBackground(attributes.background);
  }

  setBackground(background) {
    this.add.sprite(0, 0, background).setOrigin(0);
  }
}
