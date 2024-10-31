import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import { getClothingsRequest, removeClothingRequest, setClothingRequest } from 'src/store/clothing/reducer';
import {
  clothingLoadingSelector, clothingSettingLoadingSelector, clothingsReachedSelector, clothingsSelector,
} from 'src/store/clothing/selector';
import * as _ from 'lodash';
import { ChickenImg } from 'src/components/chickenImg';
import { chickenSelector } from 'src/store/chicken/selector';
import ContentLoader from 'react-content-loader';
import chickenImage from 'src/assets/images/chicken.svg';
import { isLoggedInSelector } from 'src/store/userWallet/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { useChickenContext } from 'src/contexts/chicken';

type QueryParams = {
  type: string;
};

export function ChickenWearableTable() {
  const { type } = useParams<QueryParams>();
  const dispatch = useDispatch();
  const { onOpenClothingChickens } = useChickenContext();
  const chicken = useSelector(chickenSelector);
  const clothings = useSelector(clothingsSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const isReached = useSelector(clothingsReachedSelector);
  const isFetching = useSelector(clothingLoadingSelector);
  const isClothingSettingLoading = useSelector(clothingSettingLoadingSelector);

  const [page, setPage] = useState(1);
  const [limit] = useState(8);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching || isReached) return;

    onFetchClothings(page + 1);
  }, isFetching);

  const onFetchClothings = useCallback((pageNumber: number) => {
    if (!isLoggedIn) {
      return;
    }

    if (isClothingSettingLoading) {
      return;
    }

    setPage(pageNumber);

    dispatch(getClothingsRequest({
      page: pageNumber,
      limit,
      filter: JSON.stringify({
        type: _.startCase(type),
      }),
    }));
  }, [dispatch, isLoggedIn, limit, type, isClothingSettingLoading]);

  useEffect(() => {
    onFetchClothings(1);
  }, [onFetchClothings]);

  const onSetClothing = (clothing) => {
    dispatch(setClothingRequest({
      clothingName: clothing.name,
      chickenId: chicken.id,
      clothingId: clothing.id,
    }));
  };

  const onRemoveClothing = (chickenClothing) => {
    dispatch(removeClothingRequest(chickenClothing));
  };

  const onClickClothing = (clothing, chickenClothing) => {
    if (chickenClothing) {
      onRemoveClothing(chickenClothing);
    } else {
      const usedCount = clothing.chickenClothings?.length || 0;
      const remainingCount = clothing.count - usedCount;

      if (remainingCount > 0) {
        onSetClothing(clothing);
      } else {
        onOpenClothingChickens(chicken, clothing);
      }
    }
  };

  return (
    <div className="clothings row">
      {clothings.map((clothing) => {
        const chickenClothings = chicken?.chickenClothings?.filter((entry) => entry.userWalletId === chicken.userWalletId) || [];
        const chickenClothing = chickenClothings.find((entry) => entry?.clothing?.id === clothing.id);
        const usedCount = clothing.chickenClothings?.length || 0;

        return (
          <div key={clothing.id} className="col-lg-3 col-md-4 col-sm-6 col-12">
            <div className={`clothing-item ${chickenClothing ? 'equipped' : ''}`} onClick={() => onClickClothing(clothing, chickenClothing)}>
              {chickenClothing
                ? (
                  <div className="clothing-btn clothing-check-btn">
                    <i className="fa fa-check" />
                  </div>
                )
                : (
                  <div className="clothing-btn clothing-add-btn">
                    <i className="fa fa-plus" />
                  </div>
                )}
              <ChickenImg size="auto" src={clothing.image} />
              <div className="clothing-info">
                <div className="clothing-info-top">
                  <div className="clothing-name">
                    {clothing.name}
                  </div>
                  <div className="clothing-count">
                    {clothing.count - usedCount}
                    {' '}
                    /
                    {' '}
                    {clothing.count}
                  </div>
                </div>
                <div className="clothing-set">{clothing.clothingSet}</div>
              </div>
            </div>
          </div>
        );
      })}
      {isFetching && (
        <>
          <div className="col-lg-3 col-md-4 col-sm-6 col-12">
            <div className="clothing-item">
              <img className="chicken-loading" src={chickenImage} alt="" />
              <ContentLoader viewBox="0 0 229 330" gradientRatio={1.2} backgroundColor="#d6d6d6">
                <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                <rect x="10" y="241" rx="5" ry="5" width="139" height="20" />
                <rect x="169" y="241" rx="10" ry="10" width="50" height="25" />
                <rect x="10" y="270" rx="5" ry="5" width="70" height="20" />
                <rect x="10" y="300" rx="5" ry="5" width="200" height="20" />
              </ContentLoader>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-sm-6 col-12">
            <div className="clothing-item">
              <img className="chicken-loading" src={chickenImage} alt="" />
              <ContentLoader viewBox="0 0 229 330" gradientRatio={1.2} backgroundColor="#d6d6d6">
                <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                <rect x="10" y="241" rx="5" ry="5" width="139" height="20" />
                <rect x="169" y="241" rx="10" ry="10" width="50" height="25" />
                <rect x="10" y="270" rx="5" ry="5" width="70" height="20" />
                <rect x="10" y="300" rx="5" ry="5" width="200" height="20" />
              </ContentLoader>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-sm-6 col-12">
            <div className="clothing-item">
              <img className="chicken-loading" src={chickenImage} alt="" />
              <ContentLoader viewBox="0 0 229 330" gradientRatio={1.2} backgroundColor="#d6d6d6">
                <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                <rect x="10" y="241" rx="5" ry="5" width="139" height="20" />
                <rect x="169" y="241" rx="10" ry="10" width="50" height="25" />
                <rect x="10" y="270" rx="5" ry="5" width="70" height="20" />
                <rect x="10" y="300" rx="5" ry="5" width="200" height="20" />
              </ContentLoader>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-sm-6 col-12">
            <div className="clothing-item">
              <img className="chicken-loading" src={chickenImage} alt="" />
              <ContentLoader viewBox="0 0 229 330" gradientRatio={1.2} backgroundColor="#d6d6d6">
                <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                <rect x="10" y="241" rx="5" ry="5" width="139" height="20" />
                <rect x="169" y="241" rx="10" ry="10" width="50" height="25" />
                <rect x="10" y="270" rx="5" ry="5" width="70" height="20" />
                <rect x="10" y="300" rx="5" ry="5" width="200" height="20" />
              </ContentLoader>
            </div>
          </div>
        </>
      )}
      <div ref={lastElementRef} />
    </div>
  );
}
