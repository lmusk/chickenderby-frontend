import { TRAINING_PARTNERS_PAGE_LIMIT } from 'src/pages/worldMap';
import { WorldMapScene } from 'src/game/scenes/worldMap/Home';
import ScrollablePanel from 'phaser3-rex-plugins/templates/ui/scrollablepanel/ScrollablePanel';
import SupportCardsDialog from '..';
// import Card from '../Common/Card';
import CardsPanel from '../Common/CardsPanel';
// import Frame from '../Common/Frame';
import Frame2 from '../Common/Frame2';
// import SubTitle from '../Common/SubTitle';

export default class GalleryPanel extends Phaser.GameObjects.Container {
  parent: SupportCardsDialog;

  padding = 60;

  cardsPanel: CardsPanel;

  scoreText: Phaser.GameObjects.Text;

  loading: boolean;

  constructor(parent: SupportCardsDialog) {
    super(parent.scene, 0, 0);

    this.scene.add.existing(this);
    this.parent = parent;
    this.setVisible(false);
    this.createContent();
  }

  createContent() {
    const contentContainer = this.scene.add.container(
      this.parent.leftTabSpace
      + this.padding,
      this.padding,
    );
    this.add(contentContainer);
    const cardPanelTop = 0;
    const cardPanelHeight = 600;
    const cardPanelWidth = this.parent.contentWidth - this.padding * 2;
    this.cardsPanel = new CardsPanel(
      this.scene,
      0,
      cardPanelTop,
      cardPanelWidth,
      cardPanelHeight,
      this.parent.x + this.parent.leftTabSpace + cardPanelWidth / 2 + this.padding,
      this.parent.y + cardPanelHeight / 2 + cardPanelTop + this.padding,
      (this.scene as any).trainingPartners,
      'lg',
      6,
    );
    this.cardsPanel.scrollablePanel.on('scroll', this.onScroll);
    contentContainer.add(this.cardsPanel);

    // label bg;
    const labelWidth0 = 400;
    const labelWidth1 = 150;
    const labelHeight = 50;
    const frame = new Frame2(this.scene, cardPanelWidth - labelWidth0 - labelWidth1, cardPanelHeight + this.padding / 2, labelWidth0, labelWidth1, labelHeight);
    contentContainer.add(frame);

    // label1
    const label1 = this.scene.add
      .text(cardPanelWidth - labelWidth1 - labelWidth0 / 2, cardPanelHeight + this.padding / 2 + labelHeight / 2 + 1, 'YOUR COLLECTION SCORE', {
        fontSize: '24px',
        fontFamily: 'Arial',
        color: '#3d2704',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    contentContainer.add(label1);

    // label2
    const v0 = (this.scene as WorldMapScene).trainingPartnersCount;
    const v1 = (this.scene as WorldMapScene).trainingPartnersTotalCount;
    this.scoreText = this.scene.add
      .text(cardPanelWidth - labelWidth1 / 2, cardPanelHeight + this.padding / 2 + labelHeight / 2 + 1, `${v0}/${v1}`, {
        fontSize: '24px',
        fontFamily: 'Arial',
        color: '#3d2704',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    contentContainer.add(this.scoreText);
  }

  onScroll(panel: ScrollablePanel) {
    const scene = (this.scene as WorldMapScene);
    const galleryPanel = scene.cardDialog.tabPanels[4] as GalleryPanel;

    const scroller = panel.getElement('scroller') as any;
    const value = scroller.value as number;
    const limit = scroller.minValue as number;

    const currentPage = Math.ceil(scene.trainingPartners.length / TRAINING_PARTNERS_PAGE_LIMIT);
    if (!galleryPanel.loading && Math.abs(limit - value) < 100 && scene.trainingPartnersCount > currentPage * TRAINING_PARTNERS_PAGE_LIMIT) {
      galleryPanel.loading = true;
      scene.emit('getTrainingPartners', {
        page: currentPage + 1,
        limit: TRAINING_PARTNERS_PAGE_LIMIT,
      });
    }
  }

  destroy(fromScene?: boolean): void {
    this.cardsPanel?.scrollablePanel.off('scroll', this.onScroll);
    super.destroy(fromScene);
  }
}
