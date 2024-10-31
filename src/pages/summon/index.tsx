import React, {
  useCallback,
  useEffect, useRef, useState,
} from 'react';
import { useGame, useSummonScene } from 'src/uses/game';
import { SceneName } from 'src/game/data/sceneNames';
import { useDispatch, useSelector } from 'react-redux';
import { isLoggedInSelector, userWalletSelector } from 'src/store/userWallet/selector';
import { useWalletContext } from 'src/contexts/walletProvider';
import { GachaPullMode } from 'src/constant/gacha';
import { gachaErrorSelector, trainingPartnersSelector } from 'src/store/gacha/selector';
import { gachaPullRequest } from 'src/store/gacha/reducer';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export function Summon() {
  const navigate = useNavigate();
  const container = useRef<any>();
  const { game } = useGame();
  const { summonScene } = useSummonScene();
  const { onLogin } = useWalletContext();
  const dispatch = useDispatch();
  const error = useSelector(gachaErrorSelector);
  const trainingPartners = useSelector(trainingPartnersSelector);
  const [isReady, setIsReady] = useState(false);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const userInfo = useSelector(userWalletSelector);

  const onSetIsReady = () => {
    setIsReady(true);
  };

  const onPullGacha = (mode: GachaPullMode) => {
    dispatch(gachaPullRequest(mode));
  };

  const onBack = useCallback(() => {
    navigate('/world-map');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [summonScene]);

  useEffect(() => {
    if (!game || !summonScene) {
      return;
    }
    game.scene.scenes.forEach((scene) => {
      // scene.scene.pause();
    });

    game.switchScene(SceneName.SummonPreBootScene);
    game?.scale.setGameSize(2156, 1080);
    let child = container?.current?.lastElementChild;

    summonScene.isPulling = false;
    while (child) {
      container?.current.removeChild(child);
      child = container?.current.lastElementChild;
    }
    container?.current?.appendChild(game.canvas);
    // setIsReady(summonScene.isReady);
  }, [game, summonScene]);

  useEffect(() => {
    summonScene?.on('login', onLogin);
    summonScene?.on('ready', onSetIsReady);
    summonScene?.on('pull', onPullGacha);
    summonScene?.on('back', onBack);

    return () => {
      summonScene?.remove('login', onLogin);
      summonScene?.remove('ready', onSetIsReady);
      summonScene?.remove('pull', onPullGacha);
      summonScene?.remove('back', onBack);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [summonScene, onLogin]);

  useEffect(() => {
    if (isReady) {
      summonScene?.start(isLoggedIn, userInfo);
    }
  }, [summonScene, isLoggedIn, userInfo, isReady]);

  useEffect(() => {
    if (trainingPartners?.length && isReady) {
      summonScene.onSetTrainingPartners(trainingPartners);
    }
  }, [trainingPartners, summonScene, isReady]);

  useEffect(() => {
    if (isReady && error) {
      summonScene?.onError();
      toast.error(error);
    }
  }, [error, summonScene, isReady]);

  return (
    <div
      className="summon-wrap"
    >
      <div id="summon" ref={container}>
        <div className="loading">Loading...</div>
      </div>
    </div>
  );
}

export default Summon;
