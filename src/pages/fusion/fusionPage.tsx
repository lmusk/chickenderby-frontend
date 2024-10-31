import React, {
  useCallback,
  useEffect, useMemo, useRef, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { IMAGES_URL } from 'src/constant/images';
import * as _ from 'lodash';

import { useWalletContext } from 'src/contexts/walletProvider';
import {
  fusedChickenIdSelector,
  fusedChickenSelector,
  fusionCouponSelector,
  fusionGasLimitSelector,
  fusionPricesSelector,
  isCheckedFuseAssignmentSelector,
  isCheckingFuseAssignmentSelector,
  isFusedSelector,
  isFusingSelector,
  materialChickenASelector,
  materialChickenBSelector,
} from 'src/store/fusion/selector';
import { biconomyLoadedSelector, isLoggedInSelector, userWalletSelector } from 'src/store/userWallet/selector';
import { useFusionScene, useGame } from 'src/uses/game';
import { fusionContractService } from 'src/services/contracts';
import { CHICKEN_CONTRACT_ADDRESS } from 'src/utils/config';
import {
  checkFuseChickensRequest, clearIsFused, fuseChickenRequest, getFusionPricesRequest,
} from 'src/store/fusion/reducer';
import { sleep } from 'src/utils/utils';
import { SelectMaterialChicken } from 'src/modals/selectMaterialChickens';
import { LoadingModal } from 'src/modals/loadingModal';
import { PromptModal } from 'src/modals/promptModal';
import { FusionLockTraits } from 'src/modals/fusionLockTraits';
import { traitLabels } from 'src/constant/traitLabels';
import { SceneName } from 'src/game/data/sceneNames';
import { HuhButton } from './huhButton';

const maxSize = {
  desktop: {
    maxWidth: 1920,
    maxHeight: 1080,
  },
  mobile: {
    maxWidth: 1080,
    maxHeight: 1566,
  },
};

const buttonWidths = {
  desktop: {
    addChicken: {
      width: 129,
      height: 121,
    },
    addSerum: {
      width: 90,
      height: 90,
    },
    fusion: {
      width: 152,
      height: 88,
    },
    lockTrait: {
      width: 129,
      height: 120,
    },
    viewChicken: {
      width: 97,
      height: 97,
    },
  },
  mobile: {
    addChicken: {
      width: 129,
      height: 121,
    },
    addSerum: {
      width: 90,
      height: 90,
    },
    fusion: {
      width: 152,
      height: 90,
    },
    lockTrait: {
      width: 129,
      height: 120,
    },
    viewChicken: {
      width: 97,
      height: 97,
    },
  },
};

const buttonPositions = {
  desktop: {
    addChickenLeft: {
      x: 371,
      y: 253,
    },
    addChickenRight: {
      x: 1420,
      y: 253,
    },
    addSerum: {
      x: 995,
      y: 680,
    },
    fusion: {
      x: 885,
      y: 850,
    },
    lockTraitLeft: {
      x: 558,
      y: 788,
    },
    lockTraitRight: {
      x: 1232,
      y: 788,
    },
    viewChicken: {
      x: 1060,
      y: 447,
    },
  },
  mobile: {
    addChickenLeft: {
      x: 194,
      y: 380,
    },
    addChickenRight: {
      x: 736,
      y: 380,
    },
    addSerum: {
      x: 573,
      y: 1200,
    },
    fusion: {
      x: 465,
      y: 1375,
    },
    lockTraitLeft: {
      x: 205,
      y: 840,
    },
    lockTraitRight: {
      x: 730,
      y: 840,
    },
    viewChicken: {
      x: 620,
      y: 950,
    },
  },
};

export function FusionPage() {
  const { game } = useGame();
  const { fusionScene } = useFusionScene();
  const dispatch = useDispatch();
  const biconomyLoaded = useSelector(biconomyLoadedSelector);
  const container = useRef<any>();

  const isFused = useSelector(isFusedSelector);
  const isFusing = useSelector(isFusingSelector);
  const userWallet = useSelector(userWalletSelector);
  const fusionPrices = useSelector(fusionPricesSelector);
  const isCheckingFuseAssignment = useSelector(isCheckingFuseAssignmentSelector);
  const isCheckedFuseAssignment = useSelector(isCheckedFuseAssignmentSelector);
  const fusedChicken = useSelector(fusedChickenSelector);
  const materialA = useSelector(materialChickenASelector);
  const materialB = useSelector(materialChickenBSelector);
  const gasLimit = useSelector(fusionGasLimitSelector);
  const coupon = useSelector(fusionCouponSelector);
  const fusedChickenId = useSelector(fusedChickenIdSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);

  const { onLogin } = useWalletContext();
  const [totalSerums, setTotalSerums] = useState(0);
  const [lockedTraits, setLockedTraits] = useState<any>({
    alpha: null,
    beta: null,
    gamma: null,
  });
  const [isApprovingChickens, setIsApprovingChickens] = useState(false);
  const [isWaitingApproving, setIsWaitingApproving] = useState(false);
  const [isConfirmingFusion, setIsConfirmingFusion] = useState(false);
  const [isOpenConfirmNoTraits, setIsOpenConfirmNoTraits] = useState(false);
  const [openLockTraits, setOpenLockTraits] = useState(false);
  const [generatedChicken, setGeneratedChicken] = useState<any>();
  const [openMaterialChicken, setOpenMaterialChicken] = useState<'materialA' | 'materialB'>();
  const [materialChickenA, setMaterialChickenA] = useState<any>();
  const [materialChickenB, setMaterialChickenB] = useState<any>();
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  const isMobile = useMemo(() => (height * (maxSize.desktop.maxWidth / maxSize.desktop.maxHeight)) > width, [width, height]);

  const clientWidth = useMemo(() => {
    if (!isMobile) {
      return height * (maxSize.desktop.maxWidth / maxSize.desktop.maxHeight);
    }

    const x = height * (maxSize.mobile.maxWidth / maxSize.mobile.maxHeight);
    if (x <= width) {
      return x;
    }
    return width;
  }, [isMobile, height, width]);
  const ratio = useMemo(() => clientWidth / (isMobile ? maxSize.mobile.maxWidth : maxSize.desktop.maxWidth), [clientWidth, isMobile]);
  const buttonWidth = useMemo(() => (isMobile ? buttonWidths.mobile : buttonWidths.desktop), [isMobile]);
  const buttonPosition = useMemo(() => (isMobile ? buttonPositions.mobile : buttonPositions.desktop), [isMobile]);
  const isReachedMaxWidth = useMemo(() => isMobile && clientWidth === width, [isMobile, clientWidth, width]);

  const serums = useMemo(() => {
    let serumsCount = 2;

    if (lockedTraits.alpha && fusionPrices && fusionPrices[lockedTraits.alpha?.chickenId]) {
      const price = fusionPrices[lockedTraits.alpha?.chickenId].find((item) => item.trait === lockedTraits.alpha.trait);

      if (price) {
        serumsCount += price.serums;
      }
    }

    if (lockedTraits.beta && fusionPrices && fusionPrices[lockedTraits.beta?.chickenId]) {
      const price = fusionPrices[lockedTraits.beta?.chickenId].find((item) => item.trait === lockedTraits.beta.trait);

      if (price) {
        serumsCount += price.serums;
      }
    }

    if (lockedTraits.gamma && fusionPrices && fusionPrices[lockedTraits.gamma?.chickenId]) {
      const price = fusionPrices[lockedTraits.gamma?.chickenId].find((item) => item.trait === lockedTraits.gamma.trait);

      if (price) {
        serumsCount += price.serums;
      }
    }

    return serumsCount;
  }, [lockedTraits, fusionPrices]);

  const lockedTraitsCount = useMemo(
    () => [lockedTraits?.alpha, lockedTraits?.beta, lockedTraits?.gamma]
      .filter((trait) => trait).length,
    [lockedTraits],
  );
  const lockedTraitsA = useMemo(
    () => [lockedTraits?.alpha, lockedTraits?.beta, lockedTraits?.gamma]
      .filter((trait) => trait && trait.chickenId === materialChickenA?.id)
      .map((trait) => trait.trait),
    [materialChickenA, lockedTraits],
  );
  const lockedTraitsB = useMemo(
    () => [lockedTraits?.alpha, lockedTraits?.beta, lockedTraits?.gamma]
      .filter((trait) => trait && trait.chickenId === materialChickenB?.id)
      .map((trait) => trait.trait),
    [materialChickenB, lockedTraits],
  );
  const materialChickenIds = useMemo(() => [materialChickenA, materialChickenB]
    .filter((chicken) => chicken)
    .map((chicken) => chicken.id), [materialChickenA, materialChickenB]);
  const isInsufficientSerums = useMemo(() => serums > totalSerums, [serums, totalSerums]);
  const hasPrices = useMemo(() => fusionPrices && materialChickenA && materialChickenB && !!fusionPrices[materialChickenA.id] && !!fusionPrices[materialChickenB.id], [fusionPrices, materialChickenA, materialChickenB]);
  const validLockedTransits = useMemo(() => {
    const value: any = {};

    if (!materialChickenA || !materialChickenB) {
      return value;
    }

    if (lockedTraits.alpha && [materialChickenA.id, materialChickenB.id].includes(lockedTraits.alpha.chickenId)) {
      value.alpha = lockedTraits.alpha;
    }

    if (lockedTraits.beta && [materialChickenA.id, materialChickenB.id].includes(lockedTraits.beta.chickenId)) {
      value.beta = lockedTraits.beta;
    }

    if (lockedTraits.gamma && [materialChickenA.id, materialChickenB.id].includes(lockedTraits.gamma.chickenId)) {
      value.gamma = lockedTraits.gamma;
    }

    return value;
  }, [lockedTraits, materialChickenA, materialChickenB]);

  const onResize = () => {
    if (!container.current) {
      return;
    }

    setHeight(container.current.clientHeight);
    setWidth(container.current.clientWidth);
  };

  const onSelectMaterialChicken = (chicken) => {
    if (openMaterialChicken === 'materialA') {
      setMaterialChickenA(chicken);
      fusionScene?.setMaterialChickenA(chicken);
      fusionScene?.setFusedChicken(null);
    } else {
      setMaterialChickenB(chicken);
      fusionScene?.setMaterialChickenB(chicken);
      fusionScene?.setFusedChicken(null);
    }

    setGeneratedChicken(undefined);
    setOpenMaterialChicken(undefined);
  };

  const onOpenFusedChickenDetails = () => {
    if (!generatedChicken) {
      return;
    }

    window.open(`/chicken-profile/${generatedChicken.id}/summary`, '_blank');
  };

  const onOpenMaterialChickenModal = (modal: 'materialA' | 'materialB') => {
    if (!isLoggedIn) {
      onLogin();

      return;
    }

    setOpenMaterialChicken(modal);
  };

  const onChangeLockTraits = (group, value) => {
    const clonedLockedTraits = _.cloneDeep(lockedTraits);
    clonedLockedTraits[group] = value;

    setLockedTraits(clonedLockedTraits);
  };

  const onFuse = async (isConfirmedNoTraits = false) => {
    try {
      if (!userWallet || !isLoggedIn) {
        onLogin();
        return;
      }

      if (!isConfirmedNoTraits && lockedTraitsCount === 0) {
        setIsOpenConfirmNoTraits(true);
        return;
      }

      const isApproved = await fusionContractService.isApprovedToken(userWallet.id, CHICKEN_CONTRACT_ADDRESS);

      if (!isApproved) {
        setIsApprovingChickens(true);
        await fusionContractService.setApproveAllTokens(userWallet.id, CHICKEN_CONTRACT_ADDRESS, () => {
          setIsApprovingChickens(false);
          setIsWaitingApproving(true);
        });
      }

      checkFusionAssignment();
    } catch (err) {
      dispatch(clearIsFused());
      toast.error(err.message);
      setIsApprovingChickens(false);
      setIsWaitingApproving(false);
    }
  };

  const checkFusionAssignment = () => {
    if (!userWallet || isInsufficientSerums || !materialChickenA || !materialChickenB) {
      return;
    }

    const request: any = {
      materialChickenIds: [materialChickenA.id, materialChickenB.id],
      serums,
    };

    if (!_.isEmpty(validLockedTransits)) {
      request.lockedTraits = validLockedTransits;
    }
    dispatch(checkFuseChickensRequest(request));
  };

  const getSerums = useCallback(async () => {
    if (!userWallet || !biconomyLoaded || !isLoggedIn) {
      setTotalSerums(0);
    } else {
      try {
        const res = await fusionContractService.getSerumCount(userWallet.id, 1);
        setTotalSerums(res);
      } catch {
        toast.error('Failed get balance of serums');
        setTotalSerums(0);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [materialChickenA, materialChickenB, lockedTraits, userWallet, biconomyLoaded, isLoggedIn]);

  const requestFusion = useCallback(async () => {
    if (!isCheckedFuseAssignment || !coupon || !fusedChickenId || !userWallet || materialChickenIds.length < 2 || !serums || !gasLimit) {
      return;
    }

    try {
      setIsConfirmingFusion(true);
      const { transactionHash } = await fusionContractService.fuseChicken(userWallet.id, materialChickenIds, serums, fusedChickenId, coupon, gasLimit);

      dispatch(fuseChickenRequest({
        fusedChickenId,
        materialChickenIds,
        gasLimit,
        transactionHash,
        serums,
        lockedTraits: validLockedTransits,
        coupon,
      }));
    } catch (err) {
      dispatch(clearIsFused());
      toast.error(err.message);
    } finally {
      setIsConfirmingFusion(false);
    }
  }, [dispatch, isCheckedFuseAssignment, coupon, fusedChickenId, userWallet, materialChickenIds, serums, gasLimit, validLockedTransits]);

  const onFusionCompleted = useCallback(async () => {
    if (!fusionScene || !isFused || !materialA || !materialB || !generatedChicken) {
      return;
    }

    fusionScene.setMaterialChickenA(materialA);
    fusionScene.setMaterialChickenB(materialB);
    fusionScene.setFusedChicken(generatedChicken);

    fusionScene.materialChickenA.play('Fusion2/Fusion_Disolve', false);
    fusionScene.materialChickenB.play('Fusion2/Fusion_Disolve_Flipped', false);

    await sleep(1500);

    fusionScene.fusedChicken.play('Fusion2/Fusion_Create');
    await sleep(5000);
    fusionScene.fusedChicken.play('Fusion2/Fusion_Fused_Floating', true);

    setMaterialChickenA(null);
    setMaterialChickenB(null);
    fusionScene.setMaterialChickenA(null);
    fusionScene.setMaterialChickenB(null);
    dispatch(clearIsFused());
  }, [dispatch, fusionScene, isFused, materialA, materialB, generatedChicken]);

  useEffect(() => {
    onFusionCompleted();
  }, [onFusionCompleted]);

  useEffect(() => {
    requestFusion();
  }, [requestFusion]);

  useEffect(() => {
    setIsWaitingApproving(false);
  }, [isCheckingFuseAssignment]);

  useEffect(() => {
    if (fusionScene && isFusing && !materialChickenA && !materialChickenB && materialA && materialB) {
      setMaterialChickenA(materialA);
      setMaterialChickenB(materialB);

      fusionScene.setMaterialChickenA(materialA);
      fusionScene.setMaterialChickenB(materialB);
    }
  }, [fusionScene, isFusing, materialA, materialB, materialChickenA, materialChickenB]);

  useEffect(() => {
    getSerums();
  }, [getSerums]);

  useEffect(() => {
    const clonedLockedTraits = _.cloneDeep(lockedTraits);
    let isChanged = false;
    if (clonedLockedTraits.alpha && !materialChickenIds.includes(clonedLockedTraits.alpha.chickenId)) {
      clonedLockedTraits.alpha = null;
      isChanged = true;
    }

    if (clonedLockedTraits.beta && !materialChickenIds.includes(clonedLockedTraits.beta.chickenId)) {
      clonedLockedTraits.beta = null;
      isChanged = true;
    }

    if (clonedLockedTraits.gamma && !materialChickenIds.includes(clonedLockedTraits.gamma.chickenId)) {
      clonedLockedTraits.gamma = null;
      isChanged = true;
    }

    if (isChanged) {
      setLockedTraits(clonedLockedTraits);
    }
  }, [materialChickenIds, lockedTraits]);

  useEffect(() => {
    if (!materialChickenIds.length) {
      return;
    }

    dispatch(getFusionPricesRequest(materialChickenIds));
  }, [dispatch, materialChickenIds]);

  useEffect(() => () => {
    dispatch(clearIsFused());
  }, [dispatch]);

  useEffect(() => {
    if (isFused && fusedChicken) {
      setGeneratedChicken(fusedChicken);
    }
  }, [isFused, fusedChicken]);

  useEffect(() => {
    if (game) {
      game.switchScene(SceneName.FusionScene);
      game.scale.setGameSize(1920, 1080);

      let child = container?.current?.lastElementChild;
      while (child) {
        container?.current.removeChild(child);
        child = container?.current.lastElementChild;
      }

      container?.current?.appendChild(game.canvas);
    }

    setTimeout(() => onResize(), 500);
  }, [game]);

  useEffect(() => {
    onResize();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [container]);

  useEffect(() => {
    fusionScene?.setSerumInfo(serums, totalSerums);
  }, [fusionScene, serums, totalSerums]);

  useEffect(() => {
    fusionScene?.setLockTraitInfoA(lockedTraitsA.map((item) => traitLabels[item]));
  }, [lockedTraitsA, fusionScene]);

  useEffect(() => {
    fusionScene?.setLockTraitInfoB(lockedTraitsB.map((item) => traitLabels[item]));
  }, [lockedTraitsB, fusionScene]);

  useEffect(() => {
    fusionScene?.setIsMobile(isMobile);
  }, [fusionScene, isMobile]);

  useEffect(() => {
    fusionScene?.cleanChickens();
  }, [fusionScene]);

  const isLoading = useMemo(() => isApprovingChickens || isWaitingApproving || isConfirmingFusion || isFusing || isCheckingFuseAssignment, [isApprovingChickens, isWaitingApproving, isConfirmingFusion, isFusing, isCheckingFuseAssignment]);
  const loadingTitle = useMemo(() => {
    if (isApprovingChickens) {
      return 'Please approve our fusion contract\n in MetaMask';
    }

    if (isWaitingApproving) {
      return 'Approving our fusion contract';
    }

    if (isConfirmingFusion) {
      return 'Please confirm the transaction to\n fuse your chickens';
    }

    if (isFusing) {
      return 'Transaction Confirmed';
    }

    return '';
  }, [isApprovingChickens, isWaitingApproving, isConfirmingFusion, isFusing]);

  const loadingDescription = useMemo(() => {
    if (isApprovingChickens) {
      return 'To approve our fusion contract click SIGN\n in the MetaMask window';
    }

    if (isWaitingApproving) {
      return 'Approving our fusion contract. Please wait.';
    }

    if (isConfirmingFusion) {
      return 'To complete your transaction click SIGN\n in the MetaMask window';
    }

    if (isFusing) {
      return 'Your chickens are being fused. Please wait.';
    }

    return '';
  }, [isApprovingChickens, isWaitingApproving, isConfirmingFusion, isFusing]);

  const loadingTip = useMemo(() => {
    if (isApprovingChickens) {
      return 'Tip: If MetaMask does not appear automatically,\n click on the MetaMask icon in your browser notification toolbar';
    }

    if (isWaitingApproving) {
      return 'Tip: This can take some time, depending on network congestion.';
    }

    if (isConfirmingFusion) {
      return 'Tip: If MetaMask does not appear automatically,\n click on the MetaMask icon in your browser notification toolbar';
    }

    if (isFusing) {
      return 'Tip: This can take some time, depending on network congestion.';
    }

    return '';
  }, [isApprovingChickens, isWaitingApproving, isConfirmingFusion, isFusing]);

  return (
    <div className="fusion-page">
      <div className={`fusion-canvas ${isReachedMaxWidth ? 'revert' : ''}`} ref={container} />
      {fusionScene?.isReady && (
        <div
          className="fusion-huh-container"
          style={{
            width: clientWidth,
            height: '100%',
          }}
        >
          <HuhButton
            x={buttonPosition.addChickenLeft.x}
            y={buttonPosition.addChickenLeft.y}
            width={buttonWidth.addChicken.width}
            height={buttonWidth.addChicken.height}
            ratio={ratio}
            flipped
            disabled={isLoading || isFused}
            onClick={() => onOpenMaterialChickenModal('materialA')}
            images={{
              default: IMAGES_URL.FUSION.ADD_BUTTON_ACTIVE,
              active: IMAGES_URL.FUSION.ADD_BUTTON_CLICKED,
              disabled: IMAGES_URL.FUSION.ADD_BUTTON_DISABLED,
            }}
          />
          <HuhButton
            x={buttonPosition.addChickenRight.x}
            y={buttonPosition.addChickenRight.y}
            width={buttonWidth.addChicken.width}
            height={buttonWidth.addChicken.height}
            ratio={ratio}
            disabled={isLoading || isFused}
            onClick={() => onOpenMaterialChickenModal('materialB')}
            images={{
              default: IMAGES_URL.FUSION.ADD_BUTTON_ACTIVE,
              active: IMAGES_URL.FUSION.ADD_BUTTON_CLICKED,
              disabled: IMAGES_URL.FUSION.ADD_BUTTON_DISABLED,
            }}
          />
          <HuhButton
            x={buttonPosition.addSerum.x}
            y={buttonPosition.addSerum.y}
            width={buttonWidth.addSerum.width}
            height={buttonWidth.addSerum.height}
            ratio={ratio}
            onClick={() => window.open('/serum-mint', '_blank')}
            images={{
              default: IMAGES_URL.FUSION.SERUM_BUTTON_ACTIVE,
              active: IMAGES_URL.FUSION.SERUM_BUTTON_CLICKED,
              disabled: IMAGES_URL.FUSION.SERUM_BUTTON_DISABLED,
            }}
          />
          <HuhButton
            x={buttonPosition.fusion.x}
            y={buttonPosition.fusion.y}
            width={buttonWidth.fusion.width}
            height={buttonWidth.fusion.height}
            ratio={ratio}
            disabled={!materialChickenA || !materialChickenB || isInsufficientSerums || isLoading || isFused}
            onClick={() => onFuse()}
            images={{
              default: IMAGES_URL.FUSION.FUSION_BUTTON_ACTIVE,
              active: IMAGES_URL.FUSION.FUSION_BUTTON_CLICKED,
              disabled: IMAGES_URL.FUSION.FUSION_BUTTON_DISABLED,
            }}
          />
          <HuhButton
            x={buttonPosition.lockTraitLeft.x}
            y={buttonPosition.lockTraitLeft.y}
            width={buttonWidth.lockTrait.width}
            height={buttonWidth.lockTrait.height}
            ratio={ratio}
            flipped
            disabled={!hasPrices || isLoading || isFused}
            onClick={() => materialChickenA && setOpenLockTraits(true)}
            images={{
              default: IMAGES_URL.FUSION.TRAIT_BUTTON_ACTIVE,
              active: IMAGES_URL.FUSION.TRAIT_BUTTON_CLICKED,
              disabled: IMAGES_URL.FUSION.TRAIT_BUTTON_DISABLED,
            }}
          />
          <HuhButton
            x={buttonPosition.lockTraitRight.x}
            y={buttonPosition.lockTraitRight.y}
            width={buttonWidth.lockTrait.width}
            height={buttonWidth.lockTrait.height}
            disabled={!hasPrices || isLoading || isFused}
            onClick={() => materialChickenB && setOpenLockTraits(true)}
            ratio={ratio}
            images={{
              default: IMAGES_URL.FUSION.TRAIT_BUTTON_ACTIVE,
              active: IMAGES_URL.FUSION.TRAIT_BUTTON_CLICKED,
              disabled: IMAGES_URL.FUSION.TRAIT_BUTTON_DISABLED,
            }}
          />
          <HuhButton
            x={buttonPosition.viewChicken.x}
            y={buttonPosition.viewChicken.y}
            width={buttonWidth.viewChicken.width}
            height={buttonWidth.viewChicken.height}
            disabled={!generatedChicken}
            onClick={onOpenFusedChickenDetails}
            ratio={ratio}
            images={{
              default: IMAGES_URL.FUSION.VIEW_CHICKEN_ACTIVE,
              active: IMAGES_URL.FUSION.VIEW_CHICKEN_ACTIVE,
              disabled: IMAGES_URL.FUSION.VIEW_CHICKEN_DISABLED,
            }}
          />
        </div>
      )}
      {!!openMaterialChicken && (
        <SelectMaterialChicken
          excludeChickenIds={
            [materialChickenA, materialChickenB]
              .filter((chicken) => chicken)
              .map((chicken) => chicken.id)
          }
          onSelect={onSelectMaterialChicken}
          onClose={() => setOpenMaterialChicken(undefined)}
        />
      )}
      <FusionLockTraits
        open={openLockTraits}
        lockedTraits={lockedTraits}
        materialChickenA={materialChickenA}
        materialChickenB={materialChickenB}
        serums={serums}
        totalSerums={totalSerums}
        fusionPrices={fusionPrices}
        onClose={() => setOpenLockTraits(false)}
        onChange={onChangeLockTraits}
      />
      <LoadingModal
        open={isLoading}
        title={loadingTitle}
        description={loadingDescription}
        tip={loadingTip}
      />
      <PromptModal
        open={isOpenConfirmNoTraits}
        title="You haven't locked any traits"
        description="Are you sure you wish to fuse?"
        secondaryButtonConfirmText="Lock Traits"
        confirm={() => {
          setIsOpenConfirmNoTraits(false);
          onFuse(true);
        }}
        secondaryConfirm={() => {
          setIsOpenConfirmNoTraits(false);
          setOpenLockTraits(true);
        }}
        fontSize={18}
        cancel={() => setIsOpenConfirmNoTraits(false)}
      />
    </div>
  );
}
