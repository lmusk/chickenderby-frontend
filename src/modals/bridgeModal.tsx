import React from 'react';
import { Modal } from 'react-bootstrap';
import { IMAGES_URL } from 'src/constant/images';
import { useTranslation } from 'react-i18next';

export function BridgeModal({ onClose } : { onClose: () => void }) {
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.BRIDGE_MODAL' });

  return (
    <Modal
      size="lg"
      show
      centered
      backdrop="static"
      dialogClassName="bridge-modal"
      onHide={() => onClose()}
    >
      <Modal.Header>
        <h3 className="modal-title">{t('BRIDGE_TOKENS')}</h3>
        <button type="button" className="close" onClick={onClose}>
          {' '}
          <img src={IMAGES_URL.CLOSEICON} alt="" />
          {' '}
        </button>
      </Modal.Header>
      <Modal.Body>
        <iframe title="bridge" src="https://umbria.network/widgetv2/?ref=RBwvzQCsWURrUeaE&route=ethmatic&asset=eth" width="100%" scrolling="no" />
      </Modal.Body>
    </Modal>
  );
}
