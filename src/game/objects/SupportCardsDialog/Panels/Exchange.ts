import SupportCardsDialog from '..';
// import Card from '../Common/Card';
import CardsPanel from '../Common/CardsPanel';
// import Frame from '../Common/Frame';
import SubTitle from '../Common/SubTitle';

export default class ExchangePanel extends Phaser.GameObjects.Container {
  parent: SupportCardsDialog;

  padding = 60;

  cardsPanel: CardsPanel;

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

    const subTitle = new SubTitle(
      this.scene,
      0,
      0,
      260,
      50,
      'SELL YOUR CARD',
    );
    contentContainer.add(subTitle);

    const cardPanelTop = 75;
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
      7,
    );
    contentContainer.add(this.cardsPanel);
  }
}
