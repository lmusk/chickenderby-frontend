import SupportCardsDialog from '..';
import Card from '../Common/Card';
import CardsPanel from '../Common/CardsPanel';
import Frame from '../Common/Frame';
import SubTitle from '../Common/SubTitle';

export default class LevelUpPanel extends Phaser.GameObjects.Container {
  parent: SupportCardsDialog;

  padding = 60;

  leftColumnWidth = 320;

  cardsPanel: CardsPanel;

  constructor(parent: SupportCardsDialog) {
    super(parent.scene, 0, 0);

    this.scene.add.existing(this);
    this.parent = parent;
    this.setVisible(false);
    this.createLeftColumn();
    this.createRightColumn();
  }

  createLeftColumn() {
    const cardWidth = this.leftColumnWidth;
    const cardHeight = 400;
    const leftPartContainer = this.scene.add.container(
      this.parent.leftTabSpace + this.padding,
      this.padding,
    );
    this.add(leftPartContainer);

    // card
    const card = new Card(this.scene, 0, 0, cardWidth, cardHeight);
    leftPartContainer.add(card);

    // info panel
    const infoPanelHeight = 150;
    const infoPanelContainer = this.scene.add.container(0, cardHeight + 20);
    leftPartContainer.add(infoPanelContainer);
    const infoPanelFrame = new Frame(
      this.scene,
      0,
      0,
      cardWidth,
      infoPanelHeight,
      false,
    );
    infoPanelContainer.add(infoPanelFrame);

    const nameText = this.scene.add
      .text(cardWidth / 2, 35, 'Name', {
        fontSize: '32px',
        fontFamily: 'Arial',
        color: '#3d2704',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);
    infoPanelContainer.add(nameText);

    // buttons
    const buttonContainer = this.scene.add.container(
      0,
      cardHeight + infoPanelHeight + 45,
    );
    leftPartContainer.add(buttonContainer);
    const refreshButton = this.scene.add
      .image(0, 0, 'btn_red_back')
      .setOrigin(0, 0);
    buttonContainer.add(refreshButton);
    const confirmButton = this.scene.add
      .image(cardWidth, 0, 'btn_green')
      .setOrigin(1, 0);
    buttonContainer.add(confirmButton);

    const confirmText = this.scene.add
      .text(cardWidth - confirmButton.width / 2, 38, 'CONFIRM', {
        fontSize: '28px',
        fontFamily: 'Arial',
        color: '#ffffff',
        fontStyle: 'bold',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);
    buttonContainer.add(confirmText);
  }

  createRightColumn() {
    const rightPartContainer = this.scene.add.container(
      this.parent.leftTabSpace
      + this.padding
      + this.leftColumnWidth
      + this.padding,
      this.padding,
    );
    this.add(rightPartContainer);

    const rightColumnWidth = this.parent.contentWidth - this.padding * 3 - this.leftColumnWidth;
    const subTitle = new SubTitle(
      this.scene,
      0,
      0,
      rightColumnWidth,
      50,
      'SELECT CARD',
    );
    rightPartContainer.add(subTitle);

    const cardPanelTop = 75;
    const cardPanelHeight = 600;
    const cardPanelWidth = rightColumnWidth;
    this.cardsPanel = new CardsPanel(
      this.scene,
      0,
      cardPanelTop,
      cardPanelWidth,
      cardPanelHeight,
      this.parent.x + this.parent.leftTabSpace + this.leftColumnWidth + cardPanelWidth / 2 + this.padding * 2,
      this.parent.y + cardPanelHeight / 2 + cardPanelTop + this.padding,
      (this.scene as any).trainingPartners,
      'sm',
      6,
    );
    rightPartContainer.add(this.cardsPanel);
  }
}
