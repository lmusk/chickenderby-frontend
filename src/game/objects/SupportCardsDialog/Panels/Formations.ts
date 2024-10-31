import SupportCardsDialog from '..';
// import Card from '../Common/Card';
import CardsPanel from '../Common/CardsPanel';
// import Frame from '../Common/Frame';
// import SubTitle from '../Common/SubTitle';

export default class FormationsPanel extends Phaser.GameObjects.Container {
  parent: SupportCardsDialog;

  padding = 60;

  cardsPanel: CardsPanel;

  constructor(parent: SupportCardsDialog) {
    super(parent.scene, 0, 0);

    this.scene.add.existing(this);
    this.parent = parent;
    this.setVisible(false);
  }
}
