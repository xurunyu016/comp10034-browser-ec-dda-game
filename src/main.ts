import './style.css';
import Phaser from 'phaser';
import { PlaceholderGameScene } from './scenes/PlaceholderGameScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 500,
  parent: 'app',
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
    },
  },
  scene: [PlaceholderGameScene],
};

new Phaser.Game(config);