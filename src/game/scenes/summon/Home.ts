/* eslint-disable no-await-in-loop */
import { SceneName } from 'src/game/data/sceneNames';
import { SpineGameObject } from '@esotericsoftware/spine-phaser';
import { formatNumber, sleep } from 'src/utils/utils';
import SummonButton from 'src/game/objects/SummonButton';
import SummonCard from 'src/game/objects/SummonCard';
import { GachaPullMode } from 'src/constant/gacha';
import { BaseScene } from '../BaseScene';
// import SupportCardsDialog from '../../objects/SupportCardsDialog';

const dimensions = {
  width: 2156,
  height: 1080,
};

type AudioType =
  | Phaser.Sound.NoAudioSound
  | Phaser.Sound.HTML5AudioSound
  | Phaser.Sound.WebAudioSound;

export class SummonScene extends BaseScene {
  constructor() {
    super({ key: SceneName.SummonScene });
  }

  fx: SpineGameObject;

  oneSummonBtn: SummonButton;

  tenSummonsBtn: SummonButton;

  greatBtn: SummonButton;

  loginBtn: SummonButton;

  backgroundAudio: AudioType;

  cardOpenAudio: AudioType;

  summonAudio: AudioType;

  smokeAudio: AudioType;

  summonCard1Audio: AudioType;

  summonCard10Audio: AudioType;

  summonSmoke1Audio: AudioType;

  summonSmoke2Audio: AudioType;

  summonSmoke3Audio: AudioType;

  summonSmoke4Audio: AudioType;

  summon1Audio: AudioType;

  summon10Audio: AudioType;

  goldNuggetsText: Phaser.GameObjects.Text;

  goHomeBtn: Phaser.GameObjects.Container;

  cards: SummonCard[] = [];

  isLoggedIn: boolean;

  isPulling: boolean;

  init() {
    //
  }

  create() {
    this.createEnvironment();
    this.emit('ready');
  }

  private createEnvironment() {
    this.add.sprite(0, 0, 'SUMMON_BG').setOrigin(0);

    const meteorite = this.add
      .spine(
        dimensions.width / 2,
        dimensions.height / 2,
        'Meteorite-skel',
        'Meteorite-atlas',
      )
      .setScale(1.2);

    meteorite.animationState.setAnimation(0, 'Meteorite', true);

    this.add.sprite(0, 0, 'SUMMON_MG_10').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_9').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_8').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_7').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_6').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_5').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_4').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_3').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_2').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_MG_1').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_FG_2').setOrigin(0);
    this.add.sprite(0, 0, 'SUMMON_FG_1').setOrigin(0);

    this.add.particles(
      995,
      295,
      'flares',
      {
        frame: 'white',
        color: [0x96e0da, 0x937ef3],
        colorEase: 'quart.out',
        lifespan: 1000,
        angle: { min: -100, max: -80 },
        scale: { start: 0.5, end: 0.1, ease: 'sine.in' },
        alpha: { start: 1, end: 0 },
        speed: { min: 50, max: 150 },
        advance: 2000,
        blendMode: 'ADD',
      },
    );

    this.add.particles(
      1190,
      295,
      'flares',
      {
        frame: 'white',
        color: [0x96e0da, 0x937ef3],
        colorEase: 'quart.out',
        lifespan: 1000,
        angle: { min: -100, max: -80 },
        scale: { start: 0.5, end: 0.1, ease: 'sine.in' },
        alpha: { start: 1, end: 0 },
        speed: { min: 50, max: 150 },
        advance: 2000,
        blendMode: 'ADD',
      },
    );

    this.oneSummonBtn = new SummonButton(this, 800, 950, '1 Summon').setDepth(2);
    this.tenSummonsBtn = new SummonButton(
      this,
      dimensions.width - 800,
      950,
      '10 Summons',
    ).setDepth(2);
    this.greatBtn = new SummonButton(this, dimensions.width / 2, 950, 'Great').setDepth(2);
    this.loginBtn = new SummonButton(this, dimensions.width / 2, 950, 'Login').setDepth(2);
    this.backgroundAudio = this.sound.add('summonBackground');

    this.summonCard1Audio = this.sound.add('summonCard1');
    this.summonCard10Audio = this.sound.add('summonCard10');
    this.summonSmoke1Audio = this.sound.add('summonSmoke1');
    this.summonSmoke2Audio = this.sound.add('summonSmoke2');
    this.summonSmoke3Audio = this.sound.add('summonSmoke3');
    this.summonSmoke4Audio = this.sound.add('summonSmoke4');
    this.summon1Audio = this.sound.add('summon1');
    this.summon10Audio = this.sound.add('summon10');

    this.backgroundAudio.play({ loop: true, volume: 0.5 });

    this.summonSmoke1Audio.on('complete', () => this.playSmokeAudio());
    this.summonSmoke2Audio.on('complete', () => this.playSmokeAudio());
    this.summonSmoke3Audio.on('complete', () => this.playSmokeAudio());
    this.summonSmoke4Audio.on('complete', () => this.playSmokeAudio());

    this.oneSummonBtn.event('click', () => this.onOpenSummon(GachaPullMode.SinglePull));
    this.tenSummonsBtn.event('click', () => this.onOpenSummon(GachaPullMode.TenPull));
    this.greatBtn.event('click', () => this.reset());
    this.loginBtn.event('click', () => this.emit('login'));

    this.goHomeBtn = this.add
      .container(50, 80)
      .setSize(200, 50)
      .setInteractive({ cursor: 'pointer' })
      .on('pointerdown', () => {
        this.emit('back');
      });
    const goHomeText = this.add
      .text(0, 0, 'Back', {
        fontSize: '40px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
      })
      .setOrigin(0, 0.5);
    this.goHomeBtn.add(goHomeText);

    window.addEventListener('resize', () => {
      this.game.scale.updateBounds();
      this.scale.refresh();
    });
  }

  private playSmokeAudio() {
    this.smokeAudio?.stop();
    const index = Math.floor(Math.random() * 3);

    switch (index) {
      case 0:
        this.smokeAudio = this.summonSmoke1Audio;
        break;
      case 1:
        this.smokeAudio = this.summonSmoke2Audio;
        break;
      case 2:
        this.smokeAudio = this.summonSmoke3Audio;
        break;
      case 3:
        this.smokeAudio = this.summonSmoke4Audio;
        break;
      default:
        this.smokeAudio = this.summonSmoke1Audio;
        break;
    }

    this.smokeAudio?.play();
  }

  public start(isLoggedIn, userInfo) {
    this.goldNuggetsText?.destroy(true);

    if (isLoggedIn && userInfo) {
      const goldNuggets = formatNumber(userInfo?.goldNuggets || 0, '0,0');
      this.goldNuggetsText = this.add
        .text(dimensions.width - 100, 80, goldNuggets, {
          fontSize: '40px',
          fontStyle: 'bold',
          fontFamily: 'Arial',
          align: 'center',
        })
        .setOrigin(0.5, 0.5);
    }

    if (isLoggedIn) {
      if (!this.isLoggedIn || !this.isPulling) {
        this.loginBtn?.hide();
        this.oneSummonBtn?.show();
        this.tenSummonsBtn?.show();
      }
    } else {
      this.loginBtn?.show();
      this.greatBtn?.hide();
      this.oneSummonBtn?.hide();
      this.tenSummonsBtn?.hide();
      for (const card of this.cards) {
        card?.destroy(true);
      }
      this.cards = [];
    }

    this.isLoggedIn = isLoggedIn;
  }

  private async reset() {
    this.isPulling = false;
    for (const card of this.cards) {
      card.card.animationState.setAnimation(0, 'Card_Off', false);
    }

    this.cards = [];

    this.greatBtn.hide();

    await sleep(600);

    this.oneSummonBtn.show();
    this.tenSummonsBtn.show();
  }

  private async onOpenSummon(mode: GachaPullMode) {
    this.oneSummonBtn.hide();
    this.tenSummonsBtn.hide();
    this.playSmokeAudio();
    this.fx = this.add
      .spine(
        dimensions.width / 2,
        dimensions.height / 2,
        'Summon_FX-skel',
        'Summon_FX-atlas',
      )
      .setScale(1);

    // this.fx.animationState.setAnimation(0, 'Smoke', true);

    this.goHomeBtn.setVisible(false);

    this.isPulling = true;

    this.emit('pull', mode);
  }

  async onError() {
    this.smokeAudio?.stop();
    this.fx?.destroy(true);

    this.oneSummonBtn.show();
    this.tenSummonsBtn.show();
    this.goHomeBtn.setVisible(true);
  }

  async onSetTrainingPartners(trainingPartners: any[]) {
    if (!this.fx || !this.isPulling) {
      return;
    }

    const isMultiple = trainingPartners?.length > 1;
    this.smokeAudio?.stop();
    this.summonAudio = isMultiple ? this.summon10Audio : this.summon1Audio;
    this.summonAudio.play();
    this.fx.animationState.setAnimation(0, 'Summon', false);
    this.fx.animationState.addListener({
      complete: async (e) => {
        if (e.animation.name === 'Summon') {
          this.summonAudio.stop();
          this.cardOpenAudio = isMultiple
            ? this.summonCard10Audio
            : this.summonCard1Audio;
          this.cardOpenAudio.play();
          this.fx.destroy(true);
          for (let i = 0; i < trainingPartners.length; i += 1) {
            let x = dimensions.width / 2;
            let y = dimensions.height / 2 - 130;
            const scale = isMultiple ? 0.7 : 1;
            const multipleStartX = dimensions.width / 2 - 700;
            const multipleStartY = 230;

            if (isMultiple) {
              x = (i % 5) * 350 + multipleStartX;
              y = Math.floor(i / 5) * 400 + multipleStartY;
            }

            const card = new SummonCard(this, trainingPartners[i], x, y, scale);
            this.cards.push(card);
          }

          let lastCard: SummonCard;
          for (const card of this.cards) {
            card.card.animationState.setAnimation(
              0,
              isMultiple ? 'Card_On_2' : 'Card_On_1',
              false,
            );
            await sleep(200);
            lastCard = card;
          }

          lastCard.card.animationState.addListener({
            complete: (entry) => {
              if (['Card_On_1', 'Card_On_2'].includes(entry.animation.name)) {
                this.greatBtn.show();
                this.goHomeBtn.setVisible(true);
                this.isPulling = false;
              }
            },
          });
        }
      },
    });
  }
}
