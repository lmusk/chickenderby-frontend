import { useEffect, useMemo, useState } from 'react';
import { Game } from 'src/game';
import { SceneName } from 'src/game/data/sceneNames';
import { ChickenScene } from 'src/game/scenes/ChickenScene';
import { FusionScene } from 'src/game/scenes/FusionScene';
import { WorldMapScene } from 'src/game/scenes/worldMap/Home';
import { SummonScene } from 'src/game/scenes/summon/Home';

export function useGame() {
  const [game, setGame] = useState<Game>();

  useEffect(() => {
    const getGame = async () => {
      const instance = Game.getInstance();

      await instance.waitUtilLoadGame();

      setGame(instance);
    };

    getGame();
  }, []);

  return { game };
}

export function useFusionScene() {
  const { game } = useGame();
  const [fusionScene, setFusionScene] = useState<FusionScene>();

  const scene = useMemo(() => game && game.scene.getScene(SceneName.FusionScene) as FusionScene, [game]);

  useEffect(() => {
    if (scene?.isReady) {
      setFusionScene(scene);
    }

    scene?.on('ready', () => {
      setFusionScene(scene);
    });

    return () => {
      scene?.remove('ready', () => {
        setFusionScene(undefined);
      });
    };
  }, [scene]);

  return { fusionScene };
}

export function useChickenScene() {
  const { game } = useGame();
  const [chickenScene, setChickenScene] = useState<ChickenScene>();

  const scene = useMemo(() => game && game.scene.getScene(SceneName.ChickenScene) as ChickenScene, [game]);

  useEffect(() => {
    if (scene?.isReady) {
      setChickenScene(scene);
    }

    scene?.on('ready', () => {
      setChickenScene(scene);
    });

    return () => {
      scene?.remove('ready', () => {
        setChickenScene(undefined);
      });
    };
  }, [scene]);

  return { chickenScene };
}

export function useWorldMapScene() {
  const { game } = useGame();
  const [worldMapScene, setWorldMapScene] = useState<WorldMapScene>();

  const scene = useMemo(() => game && game.scene.getScene(SceneName.WorldMapScene) as WorldMapScene, [game]);

  useEffect(() => {
    if (scene) {
      setWorldMapScene(scene);
    }
  }, [scene]);

  return { worldMapScene };
}

export function useSummonScene() {
  const { game } = useGame();
  const [summonScene, setSummonScene] = useState<SummonScene>();

  const scene = useMemo(() => game && game.scene.getScene(SceneName.SummonScene) as SummonScene, [game]);

  useEffect(() => {
    if (scene) {
      setSummonScene(scene);
    }
  }, [scene]);

  return { summonScene };
}
