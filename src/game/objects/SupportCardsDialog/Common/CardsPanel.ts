// import SummonCard from '../../SummonCard';
import Card from './Card';
import Frame from './Frame';

const COLOR_LIGHT = 0xe1c095;
const COLOR_DARK = 0xbca98c;
export default class CardsPanel extends Phaser.GameObjects.Container {
  frameTop: number;

  frameLeft: number;

  frameWidth: number;

  frameHeight: number;

  rexUI: any;

  scrollablePanel: any;

  trainingPartners: any;

  size: 'lg' | 'sm' = 'lg';

  cols: number;

  gridContainer: Phaser.GameObjects.Container;

  cardWidth: number;

  cardHeight: number;

  cardScale: number;

  span: number;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    w: number,
    h: number,
    wx: number,
    wy: number,
    trainingPartners: any,
    size: 'lg' | 'sm',
    cols: number,
  ) {
    super(scene, x, y);

    scene.add.existing(this);

    const frame = new Frame(scene, 0, 0, w, h, false);
    this.add(frame);

    this.frameWidth = w;
    this.frameHeight = h;
    this.frameTop = wy;
    this.frameLeft = wx;

    this.trainingPartners = trainingPartners;
    this.size = size;
    this.cols = cols;

    this.rexUI = (scene as any).rexUI;

    this.createScrollablePanel();
  }

  createScrollablePanel(value = 0) {
    this.scrollablePanel = this.rexUI.add
      .scrollablePanel({
        x: this.frameLeft,
        y: this.frameTop,
        width: this.frameWidth - 20,
        height: this.frameHeight - 20,

        scrollMode: 0,

        panel: {
          child: this.createContent(this),
          mask: {
            mask: true,
            updateMode: 1,
            padding: 1,
          },
        },

        slider: {
          track: this.rexUI.add.roundRectangle(0, 0, 15, 7, 9, COLOR_LIGHT),
          thumb: this.rexUI.add.roundRectangle(0, 0, 0, 0, 6, COLOR_DARK),
          adaptThumbSize: true,
          // position: 'left'
        },

        mouseWheelScroller: {
          focus: false,
          speed: 0.1,
        },
        space: {
          left: 10,
          right: 10,
          top: 10,
          bottom: 10,

          panel: 10,
          header: 10,
          footer: 10,
        },
        update() {
          //
        },
      })
      .layout()
      .setVisible(false);

    this.scrollablePanel.layout();
    const scroller = this.scrollablePanel.getElement('scroller') as any;
    scroller.value = -0.1;
  }

  createContent(parent: CardsPanel) {
    const gridContainer = this.scene.add.container();
    const isSmall = this.size === 'sm';
    this.cardWidth = isSmall ? 132 : 190;
    this.cardHeight = isSmall ? 145 : 215;
    this.cardScale = isSmall ? 0.5 : 0.75;
    this.span = isSmall ? 8 : 14;
    const count = this.trainingPartners.length;
    for (let i = 0; i < count; i += 1) {
      const x = (i % this.cols) * (this.cardWidth + this.span);
      const y = Math.floor(i / this.cols) * (this.cardHeight + this.span);
      const card = new Card(this.scene, this.trainingPartners[i].trainingPartner, x, y, this.cardScale);
      gridContainer.add(card);
    }
    const height = Math.ceil(count / this.cols) * (this.cardHeight + this.span);
    gridContainer.setSize(200, height);
    parent.gridContainer = gridContainer;
    return gridContainer;
  }

  updateContent(newTrainingPartners: any) {
    const count = newTrainingPartners.length;
    for (let i = 0; i < count; i += 1) {
      const tp = newTrainingPartners[i];
      const isNew = !this.trainingPartners.some((e: any) => tp.id === e.id);
      if (isNew) {
        const x = (i % this.cols) * (this.cardWidth + this.span);
        const y = Math.floor(i / this.cols) * (this.cardHeight + this.span);
        const card = new Card(this.scene, tp.trainingPartner, x, y, this.cardScale);
        this.gridContainer.add(card);
      }
    }

    const height = Math.ceil(count / this.cols) * (this.cardHeight + this.span);
    this.gridContainer.setSize(200, height);

    // const scroller = this.scrollablePanel.getElement('scroller') as any;
    // scroller.minValue = -height + this.frameHeight - this.span * 2; // i dont know why

    this.scrollablePanel.layout();
    this.trainingPartners = newTrainingPartners;
  }

  destroy(fromScene?: boolean): void {
    this.scrollablePanel?.destroy();
    super.destroy(fromScene);
  }
}
