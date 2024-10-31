import { addGlowEffect, removeGlowEffect } from 'src/game/utils';
import { WorldMapScene } from 'src/game/scenes/worldMap/Home';
import ExchangePanel from './Panels/Exchange';
import FormationsPanel from './Panels/Formations';
import GalleryPanel from './Panels/Gallery';
import LevelUpPanel from './Panels/LevelUp';
import LimitBreakPanel from './Panels/LimitBeak';

interface DialogTab {
  id: string;
  label: string;
  image?: Phaser.GameObjects.Image;
}

type DialogTabPanel = ExchangePanel | FormationsPanel | GalleryPanel | LevelUpPanel | LimitBreakPanel;

const TAB_TEXTURE = 'dlg_tab';
const TAB_TEXTURE_ACTIVE = 'dlg_tab_active';
export default class SupportCardsDialog extends Phaser.GameObjects.Container {
  contentWidth = 1400;

  contentHeight = 800;

  leftTabSpace = 238;

  titleWidth = 300;

  tabs: DialogTab[] = [
    {
      id: 'leve_up',
      label: 'Level Up',
    },
    {
      id: 'limit_break',
      label: 'Limit Break',
    },
    {
      id: 'formations',
      label: 'Formations',
    },
    {
      id: 'exchange',
      label: 'Exchange',
    },
    {
      id: 'gallery',
      label: 'Gallery',
    },
  ];

  tabPanels: DialogTabPanel[];

  activeTabIndex = 0;

  constructor(scene: WorldMapScene, x: number, y: number) {
    super(scene, x, y);

    scene.add.existing(this);
    this.setAlpha(0);
    this.setVisible(false);

    this.createContentFrame();

    this.createLeftTabs();

    this.createRightPanels();

    this.setActiveTab(0);
  }

  createContentFrame() {
    const contentFrameContainer = this.scene.add.container(
      this.leftTabSpace,
      0,
    );
    this.add(contentFrameContainer);

    // left top
    const leftTop = this.scene.add.image(0, 0, 'dlg_corner').setOrigin(0, 0);
    contentFrameContainer.add(leftTop);
    const frameDepth = leftTop.width;

    // top
    const top = this.scene.add
      .image(frameDepth, 0, 'dlg_border')
      .setScale(this.contentWidth - frameDepth * 2, 1)
      .setOrigin(0, 0);
    contentFrameContainer.add(top);

    // right top
    const rightTop = this.scene.add
      .image(this.contentWidth - frameDepth, 0, 'dlg_corner')
      .setOrigin(0, 0)
      .setFlipX(true);
    contentFrameContainer.add(rightTop);

    // right
    const right = this.scene.add
      .image(this.contentWidth, frameDepth, 'dlg_border')
      .setScale(this.contentHeight - frameDepth * 2, 1)
      .setRotation(Math.PI / 2)
      .setOrigin(0, 0);
    contentFrameContainer.add(right);

    // right bottom
    const rightBottom = this.scene.add
      .image(
        this.contentWidth - frameDepth,
        this.contentHeight - frameDepth,
        'dlg_corner',
      )
      .setOrigin(0, 0)
      .setFlip(true, true);
    contentFrameContainer.add(rightBottom);

    // bottom
    const bottom = this.scene.add
      .image(frameDepth, this.contentHeight - frameDepth, 'dlg_border')
      .setScale(this.contentWidth - frameDepth * 2, 1)
      .setOrigin(0, 0)
      .setFlipY(true);
    contentFrameContainer.add(bottom);

    // left bottom
    const leftBottom = this.scene.add
      .image(0, this.contentHeight - frameDepth, 'dlg_corner')
      .setOrigin(0, 0)
      .setFlipY(true);
    contentFrameContainer.add(leftBottom);

    // left
    const left = this.scene.add
      .image(0, this.contentHeight - frameDepth, 'dlg_border')
      .setScale(this.contentHeight - frameDepth * 2, 1)
      .setRotation(-Math.PI / 2)
      .setOrigin(0, 0);
    contentFrameContainer.add(left);

    // bg
    const background = this.scene.add
      .image(frameDepth, frameDepth, 'white_1x1')
      .setScale(
        this.contentWidth - frameDepth * 2,
        this.contentHeight - frameDepth * 2,
      )
      .setOrigin(0, 0)
      .setTint(0xeee3c7);
    contentFrameContainer.add(background);

    // title container
    const titleContainer = this.scene.add.container(
      this.contentWidth / 2 - this.leftTabSpace / 2,
      -10,
    );
    contentFrameContainer.add(titleContainer);

    // title left
    const titleBgCornerLeft = this.scene.add
      .image(-this.titleWidth / 2, 0, 'dlg_title_corner')
      .setOrigin(1, 0.5);
    titleContainer.add(titleBgCornerLeft);

    // title right
    const titleBgCornerRight = this.scene.add
      .image(this.titleWidth / 2, 0, 'dlg_title_corner')
      .setOrigin(0, 0.5)
      .setFlipX(true);
    titleContainer.add(titleBgCornerRight);

    // title center
    const titleBgCornerCenter = this.scene.add
      .image(0, 0, 'dlg_title_border')
      .setScale(this.titleWidth, 1)
      .setOrigin(0.5, 0.5);
    titleContainer.add(titleBgCornerCenter);

    // title text
    const titleText = this.scene.add
      .text(0, 0, 'SUPPORT CARDS', {
        fontSize: '32px',
        fontFamily: 'Arial',
        color: '#efca75',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);
    titleContainer.add(titleText);

    // close
    const btnClose = this.scene.add
      .image(this.contentWidth - 15, 15, 'dlg_close');
    btnClose.setInteractive()
      .on('pointerover', () => {
        addGlowEffect(this.scene, btnClose);
      })
      .on('pointerout', () => {
        removeGlowEffect(this.scene, btnClose);
      })
      .on('pointerdown', () => this.hide());
    contentFrameContainer.add(btnClose);
  }

  createLeftTabs() {
    const leftTabsContainer = this.scene.add.container(
      this.leftTabSpace / 2,
      90,
    );
    this.add(leftTabsContainer);

    this.tabs.forEach((tab, index) => {
      const tabContainer = this.scene.add.container(0, 90 * index);
      tab.image = this.scene.add
        .image(-this.leftTabSpace / 2, 0, index === this.activeTabIndex ? TAB_TEXTURE_ACTIVE : TAB_TEXTURE)
        .setOrigin(0, 0.5)
        .setInteractive()
        .on('pointerover', () => {
          addGlowEffect(this.scene, tab.image);
        })
        .on('pointerout', () => {
          removeGlowEffect(this.scene, tab.image);
        })
        .on('pointerdown', () => this.setActiveTab(index));
      tabContainer.add(tab.image);
      const label = this.scene.add
        .text(-this.leftTabSpace / 2 + 80, -2, tab.label, {
          fontSize: '26px',
          fontFamily: 'Arial',
          align: 'center',
        })
        .setOrigin(0, 0.5);
      tabContainer.add(label);
      leftTabsContainer.add(tabContainer);
    });
  }

  createRightPanels() {
    this.tabPanels = [
      new LevelUpPanel(this),
      new LimitBreakPanel(this),
      new FormationsPanel(this),
      new ExchangePanel(this),
      new GalleryPanel(this),
    ];
    this.tabPanels.forEach((tabPanel) => {
      this.add(tabPanel);
    });
  }

  updateTraingingPartners() {
    const scene = this.scene as WorldMapScene;
    // gallery card update
    const galleryPanel = this.tabPanels[4] as GalleryPanel;
    galleryPanel.scoreText.setText(`${scene.trainingPartnersCount}/${scene.trainingPartnersTotalCount}`);
    galleryPanel.cardsPanel.updateContent(scene.trainingPartners);
    galleryPanel.loading = false;
  }

  setActiveTab(index: number) {
    this.tabs[this.activeTabIndex].image.setTexture(TAB_TEXTURE);
    this.tabs[index].image.setTexture(TAB_TEXTURE_ACTIVE);

    this.tabPanels[this.activeTabIndex].setVisible(false);
    if (this.tabPanels[this.activeTabIndex].cardsPanel) {
      this.tabPanels[this.activeTabIndex].cardsPanel.scrollablePanel.setVisible(false);
    }
    this.tabPanels[index].setVisible(true);
    if (this.tabPanels[index].cardsPanel) {
      this.tabPanels[index].cardsPanel.scrollablePanel.setVisible(this.visible);
      this.tabPanels[index].cardsPanel.scrollablePanel.layout();
    }

    this.activeTabIndex = index;
  }

  hide() {
    this.setVisible(false);
    if (this.tabPanels[this.activeTabIndex].cardsPanel) {
      this.tabPanels[this.activeTabIndex].cardsPanel.scrollablePanel.setVisible(false);
    }
    (this.scene as WorldMapScene)?.showOverlayer(false);
    // if (this.scene) {
    //   this.scene.tweens.add({
    //     targets: this,
    //     alpha: 0,
    //     duration: 200,
    //     delay: 0,
    //     onComplete: () => {
    //       this.setVisible(false);
    //       (this.scene as WorldMapScene)?.showOverlayer(false);
    //     },
    //   });
    // }
  }

  show() {
    (this.scene as WorldMapScene)?.showOverlayer(true);
    this.setVisible(true);

    if (this.scene) {
      this.scene.tweens.add({
        targets: this,
        alpha: 1,
        duration: 200,
        delay: 0,
        onComplete: () => {
          this.setActiveTab(4); // gallery
        },
      });
    } else {
      this.setAlpha(1);
    }
  }
}
