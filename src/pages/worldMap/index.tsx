import React, {
  useCallback, useEffect, useRef, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { chickensSelector } from 'src/store/chicken/selector';
import { bawkBalanceSelector, isLoggedInSelector, jewelsBalanceSelector } from 'src/store/userWallet/selector';
import { useGame, useWorldMapScene } from 'src/uses/game';
import { useWalletContext } from 'src/contexts/walletProvider';
import { SceneName } from 'src/game/data/sceneNames';
import { MyChickensModal } from 'src/modals/myChickens';
import { RacesModal } from 'src/modals/racesModal';
import { trainingPartnersPullRequest } from 'src/store/traningPartners/reducer';

import { SummonScene } from 'src/game/scenes/summon/Home';
import { trainingPartnersCountSelector, trainingPartnersSelector, trainingPartnersTotalCountSelector } from 'src/store/traningPartners/selector';
import { PaginatedRequest } from 'src/models';

export const TRAINING_PARTNERS_PAGE_LIMIT = 24;

export function WorldMap() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isLoggedIn = useSelector(isLoggedInSelector);
  const myChickens = useSelector(chickensSelector);
  const { onLogin, openChooseAccount } = useWalletContext();
  const [chickens, setChickens] = useState<any[]>([]);
  const [isOpenChickens, setIsOpenChickens] = useState(false);
  const [isOpenRaces, setIsOpenRaces] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const trainingPartners = useSelector(trainingPartnersSelector);
  const trainingPartnersTotalCount = useSelector(trainingPartnersTotalCountSelector);
  const trainingPartnersCount = useSelector(trainingPartnersCountSelector);
  const bawkBalance = useSelector(bawkBalanceSelector);
  const jewelsBalance = useSelector(jewelsBalanceSelector);

  const container = useRef<any>();
  const { game } = useGame();
  const { worldMapScene } = useWorldMapScene();

  const onSetIsReady = () => {
    setIsReady(true);
  };

  const onGetTrainingPartners = (payload: PaginatedRequest) => {
    dispatch(trainingPartnersPullRequest(payload));
  };

  useEffect(() => {
    if (isReady && isLoggedIn) {
      worldMapScene.onSetTrainingPartners(trainingPartners, trainingPartnersCount, trainingPartnersTotalCount);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trainingPartners, trainingPartnersTotalCount, trainingPartnersCount, isReady, isLoggedIn]);

  useEffect(() => {
    if (!game || !worldMapScene) {
      return () => {
        //
      };
    }

    game.scene.scenes.forEach((scene) => {
      const backgroundAudio = (scene as SummonScene)?.backgroundAudio;
      if (backgroundAudio) {
        backgroundAudio.stop();
      }
      // scene.scene.pause();
    });

    game.switchScene(SceneName.WorldMapPreBootScene);

    game?.scale.setGameSize(1920, 1080);
    let child = container?.current?.lastElementChild;

    while (child) {
      container?.current.removeChild(child);
      child = container?.current.lastElementChild;
    }

    container?.current?.appendChild(game.canvas);

    return () => {
      worldMapScene.onDestroy();
    };
  }, [game, worldMapScene]);

  useEffect(() => {
    if (!worldMapScene || !isReady || !isLoggedIn) return;
    worldMapScene.setBawkBalance(bawkBalance);
    worldMapScene.setJewelsBalance(jewelsBalance);
  }, [worldMapScene, isReady, isLoggedIn, bawkBalance, jewelsBalance]);

  useEffect(() => {
    if (!isLoggedIn) {
      if (chickens.length) {
        setChickens([]);
      }
    } else if (!chickens.length) {
      setChickens(myChickens);
    }
  }, [isLoggedIn, chickens, myChickens]);

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    onGetTrainingPartners({ page: 1, limit: TRAINING_PARTNERS_PAGE_LIMIT });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn]);

  useEffect(() => {
    worldMapScene?.on('login', onLogin);
    worldMapScene?.on('ready', onSetIsReady);
    worldMapScene?.on('getTrainingPartners', onGetTrainingPartners);

    return () => {
      worldMapScene?.remove('login', onLogin);
      worldMapScene?.remove('ready', onSetIsReady);
      worldMapScene?.remove('getTrainingPartners', onGetTrainingPartners);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worldMapScene, onLogin]);

  const onClickBuilding = useCallback((name: string) => {
    if (name === 'chickens') {
      if (!isLoggedIn) {
        onLogin();
      } else {
        setIsOpenChickens(true);
      }
    }

    if (name === 'support_card' && isReady) {
      if (!isLoggedIn) {
        onLogin();
      } else if (worldMapScene.trainingPartners) {
        worldMapScene?.cardDialog.show();
      } else {
        onGetTrainingPartners({ page: 1, limit: TRAINING_PARTNERS_PAGE_LIMIT });
      }
    }

    if (name === 'racing') {
      setIsOpenRaces(true);
    }

    if (name === 'summon') {
      navigate('/summon');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, onLogin, isReady]);

  useEffect(() => {
    worldMapScene?.showOverlayer(openChooseAccount);
  }, [openChooseAccount, worldMapScene]);

  useEffect(() => {
    worldMapScene?.on('click', onClickBuilding);

    return () => {
      worldMapScene?.remove('click', onClickBuilding);
    };
  }, [worldMapScene, onClickBuilding]);

  return (
    <div className="world-map-wrap">
      <div id="world-map" ref={container}>
        <div className="loading">Loading...</div>
      </div>
      <MyChickensModal open={isOpenChickens} onClose={() => setIsOpenChickens(false)} />
      <RacesModal open={isOpenRaces} onClose={() => setIsOpenRaces(false)} />
    </div>
  );
}

export default WorldMap;
