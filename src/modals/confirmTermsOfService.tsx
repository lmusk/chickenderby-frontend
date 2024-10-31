import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { IMAGES_URL } from 'src/constant/images';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { WalletActions } from 'src/store/common/action';

export function ConfirmTermsOfServiceModal() {
  const dispatch = useDispatch();
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.TERMS_CONFIRM_MODAL' });
  const [isConfirmed, setIsConfirmed] = useState(false);
  const onConfirm = () => {
    dispatch(WalletActions.updateAction({
      isConfirmedTos: true,
    }));
  };

  return (
    <Modal
      contentClassName="terms-confirm-modal"
      centered
      show
    >
      <Modal.Header>
        {t('TERMS_CONFIRM_TITLE')}
      </Modal.Header>
      <Modal.Body>
        <div>
          <img src={IMAGES_URL.TERMS_CHICKEN} alt="" />
          <p>
            {t('TO_RACE_CHICKENS_AND_USE_SERVICE')}
            {' '}
            <Link to="/terms-of-service" target="_blank">{t('TERMS_OF_SERVICE')}</Link>
          </p>
        </div>
        <div className="custom-checkbox left">
          <label>
            <input
              type="checkbox"
              checked={isConfirmed}
              onClick={() => setIsConfirmed(!isConfirmed)}
            />
            {(t('I_HAVE_READ_AND_ACCEPT'))}
            {' '}
            <Link to="/terms-of-service" target="_blank">{t('TERMS_OF_SERVICE')}</Link>
          </label>
        </div>
        <button
          type="button"
          disabled={!isConfirmed}
          onClick={() => onConfirm()}
          className="btn btn-refresh"
        >
          {t('ACCEPT')}
        </button>
      </Modal.Body>
    </Modal>
  );
}
