import React from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  NavLink, Routes, Route, Navigate,
} from 'react-router-dom';
import { ChickenImg } from 'src/components/chickenImg';
import { Loading } from 'src/components/loading';
import { chickenSelector } from 'src/store/chicken/selector';
import { removeClothingRequest } from 'src/store/clothing/reducer';
import { clothingSettingLoadingSelector } from 'src/store/clothing/selector';
import { ChickenWearableTable } from './chickenWearableTable';

export function ChickenWearables() {
  const dispatch = useDispatch();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.CHICKEN_DETAILS.WEARABLES' });
  const chicken = useSelector(chickenSelector);
  const isClothingSettingLoading = useSelector(clothingSettingLoadingSelector);

  const chickenClothings = chicken?.chickenClothings?.filter((entry) => entry.userWalletId === chicken.userWalletId) || [];
  const head = chickenClothings.find((entry) => entry.clothing.type === 'Head');
  const body = chickenClothings.find((entry) => entry.clothing.type === 'Body');
  const eyes = chickenClothings.find((entry) => entry.clothing.type === 'Eyes');
  const neck = chickenClothings.find((entry) => entry.clothing.type === 'Neck');
  const feet = chickenClothings.find((entry) => entry.clothing.type === 'Feet');

  const onRemoveClothing = (chickenClothing) => {
    dispatch(removeClothingRequest(chickenClothing));
  };

  return (
    <div className="chicken-wearables">
      <div className="chicken-clothings">
        <div className="chicken-clothing-item">
          {!!head && (
            <>
              <i className="fa fa-close" onClick={() => onRemoveClothing(head)} />
              <ChickenImg src={head.clothing.image} />
            </>
          )}
        </div>
        <div className="chicken-clothing-item">
          {!!body && (
            <>
              <i className="fa fa-close" onClick={() => onRemoveClothing(body)} />
              <ChickenImg src={body.clothing.image} />
            </>
          )}
        </div>
        <div className="chicken-clothing-item">
          {!!eyes && (
            <>
              <i className="fa fa-close" onClick={() => onRemoveClothing(eyes)} />
              <ChickenImg src={eyes.clothing.image} />
            </>
          )}
        </div>
        <div className="chicken-clothing-item">
          {!!neck && (
            <>
              <i className="fa fa-close" onClick={() => onRemoveClothing(neck)} />
              <ChickenImg src={neck.clothing.image} />
            </>
          )}
        </div>
        <div className="chicken-clothing-item">
          {!!feet && (
            <>
              <i className="fa fa-close" onClick={() => onRemoveClothing(feet)} />
              <ChickenImg src={feet.clothing.image} />
            </>
          )}
        </div>
      </div>
      <div className="chicken-main-header">
        <NavLink className={({ isActive }) => (isActive ? ' active' : '')} to="./head">{t('HEAD')}</NavLink>
        <NavLink className={({ isActive }) => (isActive ? ' active' : '')} to="./body">{t('BODY')}</NavLink>
        <NavLink className={({ isActive }) => (isActive ? ' active' : '')} to="./eyes">{t('EYES')}</NavLink>
        <NavLink className={({ isActive }) => (isActive ? ' active' : '')} to="./neck">{t('NECK')}</NavLink>
        <NavLink className={({ isActive }) => (isActive ? ' active' : '')} to="./feet">{t('FEET')}</NavLink>
      </div>
      <Routes>
        <Route path="/:type" element={<ChickenWearableTable />} />
        <Route
          path="/*"
          element={<Navigate to="./head" replace />}
        />
      </Routes>
      {isClothingSettingLoading && (
        <div className="loading-main">
          <Loading size={200} />
        </div>
      )}
    </div>
  );
}
