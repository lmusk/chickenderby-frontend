import Phaser from 'phaser';

export {};

declare global {
  interface Window {
    grecaptcha: any; // 👈️ turn off type checking
    game: Phaser.Game;
    worldMap: Phaser.Game;
    ethereum: any;
    WebFont: any;
  }
}
