import React, {
  useCallback, useEffect, useRef, useState,
} from 'react';
import { Modal } from 'react-bootstrap';
import { IMAGES_URL } from 'src/constant/images';
import { getChickenName } from 'src/utils/chicken';
import {
  breakText, getUserName,
} from 'src/utils/utils';
import { useTranslation } from 'react-i18next';
import { ChickenImg } from 'src/components/chickenImg';
import { ChickenSummary } from 'src/components/chicken-summary';

export function ViewChicken({ chicken, open, onClose }): JSX.Element {
  const ref = useRef<any>();
  const [width, setWidth] = useState(0);
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.VIEW_CHICKEN' });

  const onResize = useCallback(() => {
    if (ref.current && open) {
      setWidth(ref?.current?.clientWidth || 0);
    }
  }, [ref, open]);

  useEffect(() => {
    window.addEventListener('resize', onResize);
    onResize();

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [onResize]);

  return (
    <Modal
      size="lg"
      centered
      dialogClassName="view-chicken"
      show={open}
      onHide={() => onClose()}
    >
      <Modal.Header>
        <Modal.Title>{t('VIEW_CHICKEN_DETAILS')}</Modal.Title>
        <button type="button" className="close" onClick={onClose}>
          <img src={IMAGES_URL.CLOSEICON} alt="" />
        </button>
      </Modal.Header>
      <Modal.Body>
        <div className="chicken-box-sm">
          <p>
            {' '}
            <ChickenImg src={chicken?.clothingImage || chicken?.image} size="auto" />
            {' '}
          </p>
          <div className="chicken-user">
            <table className="table">
              <thead>
                <tr>
                  <th>{t('OWNER')}</th>
                  <th>{t('NAME')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML={{
                      __html: breakText(getUserName(chicken?.userWalletId, chicken?.userWallet?.username)),
                    }}
                  />
                  <td
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML={{
                      __html: getChickenName(chicken, true),
                    }}
                  />
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-4" ref={ref}>
          <ChickenSummary chicken={chicken} width={width} columnWidth={190} defaultColumn={4} />
        </div>
      </Modal.Body>
    </Modal>
  );
}
