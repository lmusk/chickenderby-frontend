import React from 'react';
import { Modal } from 'react-bootstrap';
import { IMAGES_URL } from 'src/constant/images';
import { normalizeNumber } from 'src/utils/utils';
import { useTranslation } from 'react-i18next';

export function LandMintConfirmation({
  price,
  amount,
  open,
  onClose,
  onConfirm,
}: {
  price: number,
  amount: number
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.LAND_MINT_CONFIRMATION' });
  return (
    <Modal
      centered
      dialogClassName="transaction-confirmation"
      show={open}
      backdrop="static"
    >
      <Modal.Header>
        <Modal.Title>{t('TRANSACTION_CONFIRMATION')}</Modal.Title>
        <button type="button" className="close" onClick={onClose}>
          <img src={IMAGES_URL.CLOSEICON} alt="" />
        </button>
      </Modal.Header>
      <Modal.Body>
        <h4>{t('CURRENT_MINT_PRICE')}</h4>
        <p>
          {normalizeNumber(price)}
          {' '}
          WETH
        </p>
        <h4>{t('MINT_AMOUNT')}</h4>
        <p>
          {amount}
        </p>
        <h4>{t('ESTIMATED_TX_FEE')}</h4>
        <p>0.00 WETH</p>
        <h4>{t('ESTIMATED_TOTAL')}</h4>
        <p>
          {normalizeNumber(amount * price)}
          {' '}
          WETH
        </p>
        <h4 className="text-center">
          {normalizeNumber(amount * price)}
          {' '}
          WETH
        </h4>
        <div className="bottom-btn">
          <button type="button" onClick={onClose} className="btn btn-go">
            {t('GO_BACK')}
          </button>
          <button
            type="button"
            className="btn btn-confirm"
            onClick={onConfirm}
          >
            {t('CONFIRM')}
          </button>
        </div>
      </Modal.Body>
    </Modal>
  );
}
