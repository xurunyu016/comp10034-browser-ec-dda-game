import Phaser from 'phaser';

export class PlaceholderGameScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;
  private obstacles!: Phaser.Physics.Arcade.Group;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private hudText!: Phaser.GameObjects.Text;
  private elapsedSeconds = 0;
  private collisions = 0;

  constructor() {
    super('PlaceholderGameScene');
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#0f172a');

    // Player placeholder sprite
    this.player = this.add.rectangle(400, 430, 34, 34, 0x2a6f7f);
    this.physics.add.existing(this.player);
    const playerBody = this.player.body as Phaser.Physics.Arcade.Body;
    playerBody.setCollideWorldBounds(true);

    // Obstacle group (object pooling to be integrated in Phase 3)
    this.obstacles = this.physics.add.group();

    this.time.addEvent({
      delay: 700,
      loop: true,
      callback: () => {
        const x = Phaser.Math.Between(28, 772);
        const size = Phaser.Math.Between(22, 34);
        const obs = this.add.rectangle(x, -24, size, size, 0x94a3b8);
        this.physics.add.existing(obs);
        this.obstacles.add(obs);
        const obsBody = obs.body as Phaser.Physics.Arcade.Body;
        obsBody.setVelocity(Phaser.Math.Between(-35, 35), 220);
      },
    });

    this.physics.add.overlap(this.player, this.obstacles, (_playerObj, obstacleObj) => {
      if (obstacleObj instanceof Phaser.GameObjects.Rectangle) {
        obstacleObj.destroy();
        this.collisions += 1;
      }
    });

    this.cursors = this.input.keyboard?.createCursorKeys();
    this.hudText = this.add.text(16, 14, '', {
      fontSize: '14px',
      color: '#e2e8f0',
      fontFamily: 'monospace',
    });
  }

  update(_time: number, delta: number): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(0);
    const moveSpeed = 280;

    if (this.cursors?.left.isDown) body.setVelocityX(-moveSpeed);
    if (this.cursors?.right.isDown) body.setVelocityX(moveSpeed);
    if (this.cursors?.up.isDown) body.setVelocityY(-moveSpeed);
    if (this.cursors?.down.isDown) body.setVelocityY(moveSpeed);

    for (const obj of this.obstacles.getChildren()) {
      if (obj instanceof Phaser.GameObjects.Rectangle && obj.y > 540) {
        obj.destroy();
      }
    }

    this.elapsedSeconds += delta / 1000;
    const fps = this.game.loop.actualFps.toFixed(1);
    this.hudText.setText(
      `Scaffold v0.1 | Time: ${this.elapsedSeconds.toFixed(1)}s | Collisions: ${this.collisions} | FPS: ${fps}`
    );
  }
}