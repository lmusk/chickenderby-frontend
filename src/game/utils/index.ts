export const addGlowEffect = (scene: any, obj: any) => {
  const postFxPlugin = scene.plugins.get('rexglowfilterpipelineplugin');

  if (postFxPlugin) {
    const pipeline = postFxPlugin.add(obj);
    obj.glowTask = scene.tweens.add({
      targets: pipeline,
      intensity: 0.02,
      ease: 'Linear',
      duration: Phaser.Math.Between(500, 1000),
      repeat: -1,
      yoyo: true,
    });
  }
};

export const removeGlowEffect = (scene: any, obj: any) => {
  const postFxPlugin = scene.plugins.get('rexglowfilterpipelineplugin');

  if (postFxPlugin) {
    postFxPlugin.remove(obj);
    obj.glowTask.stop();
    obj.glowTask = null;
  }
};
