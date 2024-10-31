import React, {
  useCallback, useEffect, useMemo, useRef, useState,
} from 'react';
import { useGame, useWorldMapScene } from 'src/uses/game';
import { SceneName } from 'src/game/data/sceneNames';
import { chickensSelector } from 'src/store/chicken/selector';
import { useSelector } from 'react-redux';
import { isLoggedInSelector } from 'src/store/userWallet/selector';
import { MyChickensModal } from 'src/modals/myChickens';
import { useWalletContext } from 'src/contexts/walletProvider';
import { RacesModal } from 'src/modals/racesModal';
import { WorldMapHeader } from './header';

const menuWidth = 86;
export function OldWorldMap() {
  // const isLoggedIn = useSelector(isLoggedInSelector);
  // const myChickens = useSelector(chickensSelector);
  // const { onLogin } = useWalletContext();
  // const [isLargerScreen, setIsLargerScreen] = useState(true);
  // const [isWideScreen, setIsWideScreen] = useState(true);
  // const [isOpenNav, setIsOpenNav] = useState(false);
  // const [isOpenChickens, setIsOpenChickens] = useState(false);
  // const [isOpenRaces, setIsOpenRaces] = useState(false);
  // const [smallWidth, setSmallWidth] = useState(false);
  // const [chickens, setChickens] = useState<any[]>([]);
  // const container = useRef<any>();
  // const { game } = useGame();
  // const { worldMapScene } = useWorldMapScene();

  // const { gameWidth, gameHeight } = useMemo(() => {
  //   if (isLargerScreen) {
  //     return {
  //       gameWidth: 1920,
  //       gameHeight: 1080,
  //     };
  //   }

  //   if (isWideScreen) {
  //     return {
  //       gameWidth: 1920 * 0.9,
  //       gameHeight: 1080 * 0.9,
  //     };
  //   }

  //   return {
  //     gameWidth: 1820,
  //     gameHeight: 1080,
  //   };
  // }, [isWideScreen, isLargerScreen]);

  // const gameRatio = useMemo(() => gameWidth / gameHeight, [gameWidth, gameHeight]);

  // const onResize = useCallback(() => {
  //   if (!worldMapScene) {
  //     return;
  //   }

  //   const windowRatio = (window.innerWidth - menuWidth) / window.innerHeight;

  //   setSmallWidth(windowRatio < gameRatio);

  //   worldMapScene.onChangeSize(isLargerScreen, isWideScreen, window.innerWidth, window.innerHeight);
  // }, [worldMapScene, gameRatio, isLargerScreen, isWideScreen]);

  // const onClickBuilding = useCallback((name: string) => {
  //   if (name === 'chickens') {
  //     if (!isLoggedIn) {
  //       onLogin();
  //     } else {
  //       setIsOpenChickens(true);
  //     }
  //   }

  //   if (name === 'publicRacing') {
  //     setIsOpenRaces(true);
  //   }
  // }, [isLoggedIn, onLogin]);

  // useEffect(() => {
  //   if (!game || !worldMapScene) {
  //     return;
  //   }

  //   game.switchScene(SceneName.WorldMapPreBootScene);
  //   game?.scale.setGameSize(1920, 1080);
  //   let child = container?.current?.lastElementChild;

  //   while (child) {
  //     container?.current.removeChild(child);
  //     child = container?.current.lastElementChild;
  //   }

  //   container?.current?.appendChild(game.canvas);
  // }, [game, worldMapScene]);

  // useEffect(() => {
  //   window.addEventListener('resize', onResize);

  //   onResize();
  //   return () => {
  //     window.removeEventListener('resize', onResize);
  //   };
  // }, [onResize]);

  // useEffect(() => {
  //   if (worldMapScene) {
  //     worldMapScene.onChangeSize(isLargerScreen, isWideScreen, window.innerWidth, window.innerHeight);
  //   }
  // }, [worldMapScene, isLargerScreen, isWideScreen]);

  // useEffect(() => {
  //   if (!isLoggedIn) {
  //     setChickens([]);
  //   } else if (!chickens.length) {
  //     setChickens(myChickens);
  //   }
  // }, [isLoggedIn, chickens, myChickens]);

  // useEffect(() => {
  //   if (chickens.length && worldMapScene) {
  //     worldMapScene.onSetChickens(isLoggedIn ? chickens : []);
  //   }
  // }, [isLoggedIn, chickens, worldMapScene]);

  // useEffect(() => {
  //   worldMapScene?.onEnableEvents(!isOpenNav && !isOpenChickens && !isOpenRaces);
  // }, [worldMapScene, isOpenNav, isOpenChickens, isOpenRaces]);

  // useEffect(() => {
  //   worldMapScene?.on('click', onClickBuilding);

  //   return () => {
  //     worldMapScene?.remove('click', onClickBuilding);
  //   };
  // }, [worldMapScene, onClickBuilding]);

  // return (
  //   <div
  //     className="world-map-container"
  //     style={{
  //       flexDirection: smallWidth ? 'column-reverse' : 'row',
  //       alignItems: smallWidth ? 'flex-end' : 'flex-start',
  //     }}
  //   >
  //     <div
  //       className="world-map-wrap"
  //       style={{
  //         height: smallWidth ? undefined : '100%',
  //       }}
  //     >
  //       <div id="world-map" ref={container}>
  //         <div className="loading">Loading...</div>
  //       </div>
  //     </div>
  //     <WorldMapHeader
  //       isOpenNav={isOpenNav}
  //       onOpenNave={(val) => setIsOpenNav(val)}
  //       isLargerScreen={isLargerScreen}
  //       isWideScreen={isWideScreen}
  //       showText={smallWidth}
  //       onChangeLargeScreen={() => setIsLargerScreen(!isLargerScreen)}
  //       onChangeWideScreen={() => setIsWideScreen(!isWideScreen)}
  //     />
  //     <MyChickensModal open={isOpenChickens} onClose={() => setIsOpenChickens(false)} />
  //     <RacesModal open={isOpenRaces} onClose={() => setIsOpenRaces(false)} />
  //   </div>
  // );
}

export default OldWorldMap;
