import React from 'react';
import { Modal } from 'react-bootstrap';
import { Loading } from 'src/components/loading';
import { useTranslation, Trans } from 'react-i18next';

export function LandMintComplete({
  open,
  isApproving,
  isConfirm,
}: {
  open: boolean;
  isApproving: boolean;
  isConfirm: boolean
}) {
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.LAND_MINT_COMPLETE' });
  return (
    <Modal
      centered
      dialogClassName="complete-transaction"
      show={open}
      backdrop="static"
    >
      <Modal.Body>
        {isConfirm ? (
          <>
            <h3>
              <Trans t={t} i18nKey="COMPLETE_TRANSACTION_METAMASK">
                Please complete your transaction
                <br />
                in MetaMask
              </Trans>
            </h3>
            <p>
              {t('TO_COMPLETE_TRANSACTION')}
            </p>
            <Loading size={150} color="green" />
            <h5>
              <Trans t={t} i18nKey="TIP_IF_METAMASk_DOES_NOT_APPEAR">
                Tip: If MetaMask does not appear automatically,
                <br />
                click on the MetaMask icon in your browser notification toolbar
              </Trans>
            </h5>
          </>

        ) : (
          <>
            {isApproving ? (
              <>
                <h3>
                  <Trans t={t} i18nKey="APPROVE_CONTRACT">
                    Please approve our contract
                    <br />
                    in MetaMask
                  </Trans>
                </h3>
                <p>{t('TO_APPROVE_CONTRACT')}</p>

                <Loading size={150} color="green" />
                <h5>
                  <Trans t={t} i18nKey="TIP_IF_METAMASk_DOES_NOT_APPEAR">
                    Tip: If MetaMask does not appear automatically,
                    <br />
                    click on the MetaMask icon in your browser notification toolbar
                  </Trans>
                </h5>
              </>
            ) : (
              <>
                <h3>{t('TRANSACTION_CONFIRMED')}</h3>
                <p>{t('WE_ARE_MINTING')}</p>
                <Loading size={150} color="green" />
                <h5>
                  {t('TIP_THIS_CAN_TAKE_SOME_TIME')}
                </h5>
              </>
            )}
          </>
        )}
      </Modal.Body>
    </Modal>
  );
}
