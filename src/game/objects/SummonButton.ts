import { SpineGameObject } from '@esotericsoftware/spine-phaser';
import EventEmitter from 'events';

type SummonButtonEvents = 'click';

/* eslint-disable no-restricted-syntax */
export default class SummonButton extends Phaser.GameObjects.Container {
  private eventEmitter: EventEmitter = new EventEmitter();

  btn: SpineGameObject;

  btnText: Phaser.GameObjects.Text;

  btnPlaceholder: Phaser.GameObjects.Image;

  clickAudio: Phaser.Sound.NoAudioSound | Phaser.Sound.HTML5AudioSound | Phaser.Sound.WebAudioSound;

  hoverAudio: Phaser.Sound.NoAudioSound | Phaser.Sound.HTML5AudioSound | Phaser.Sound.WebAudioSound;

  tweenPtr: any;

  constructor(scene: Phaser.Scene, x: number, y: number, text: string) {
    super(scene, x, y);

    scene.add.existing(this);

    this.btn = scene.add
      .spine(0, 0, 'Summon_Button-skel', 'Summon_Button-atlas')
      .setScale(1);

    this.btnText = scene.add
      .text(0, 0, text, {
        fontSize: '27px',
        fontStyle: 'bold',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5, 0.5)
      .setAlpha(0);

    this.btnPlaceholder = scene.add
      .image(0, 0, 'placeholder')
      .setOrigin(0.5, 0.5)
      .setScale(450, 100)
      .setAlpha(0);

    this.add(this.btn);
    this.add(this.btnText);
    this.add(this.btnPlaceholder);
    this.clickAudio = this.scene.sound.add('summonClick');
    this.hoverAudio = this.scene.sound.add('summonHover');

    this.btnPlaceholder.setInteractive({ cursor: 'pointer' });
    this.btnPlaceholder.on('pointerdown', (event) => this.onClickButton(event));
    this.btnPlaceholder.on('pointerover', () => {
      this.hoverAudio.play();
    });
    this.btnPlaceholder.on('pointerout', () => {
      this.hoverAudio.stop();
    });

    this.btnPlaceholder.on('pointerdown', (event) => this.onClickButton(event));
    this.btn.animationState.addListener({
      complete: (e) => {
        if (['Button_On', 'Button_Mouse_Off'].includes(e.animation.name)) {
          this.btn.animationState.setAnimation(0, 'Button', true);
        }
      },
    });
  }

  private async onClickButton(pointer: Phaser.Input.Pointer) {
    this.emit('click');
    this.hoverAudio.stop();
    this.clickAudio.play();

    const clickFX = this.scene.add.spine(
      pointer.x,
      pointer.y + 65,
      'ClickEffect-skel',
      'ClickEffect-atlas',
    );

    clickFX.setDepth(5);
    clickFX.animationState.setAnimation(0, 'Click_Animation', false);

    clickFX.animationState.addListener({
      complete: () => {
        clickFX.destroy(true);
      },
    });
  }

  public async hide() {
    if (this.visible) {
      if (this.tweenPtr) {
        this.tweenPtr.remove();
      }
      this.tweenPtr = this.scene.tweens.add({
        targets: this.btnText,
        alpha: 0,
        duration: 200,
        onComplete: () => {
          this.setVisible(false);
          this.tweenPtr.remove();
          this.tweenPtr = null;
        },
      });
      this.btnPlaceholder.setAlpha(0);
      this.btn.animationState.setAnimation(0, 'Button_Off', false);
    }
  }

  public async show() {
    this.setVisible(true);
    this.btn.animationState.setAnimation(0, 'Button_On', false);
    if (this.tweenPtr) {
      this.tweenPtr.remove();
    }
    this.tweenPtr = this.scene.tweens.add({
      targets: this.btnText,
      alpha: 1,
      duration: 600,
      onComplete: () => {
        this.tweenPtr.remove();
        this.tweenPtr = null;
      },
    });
    this.btnPlaceholder.setAlpha(1);
  }

  public event(
    eventName: SummonButtonEvents,
    listener: (...args: any[]) => void,
  ): void {
    this.eventEmitter.on(eventName, listener);
  }

  public emit(eventName: SummonButtonEvents, ...args: any[]): boolean {
    return this.eventEmitter.emit(eventName, ...args);
  }

  public removeEvent(
    eventName: SummonButtonEvents,
    listener: (...args: any[]) => void,
  ): void {
    this.eventEmitter.removeListener(eventName, listener);
  }
}
