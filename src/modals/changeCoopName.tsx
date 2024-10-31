import React, { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';

import { OPENSIVE_WORDS } from 'src/constant/opensive_words';
import { useTranslation } from 'react-i18next';

export function ChangeCoopName({
  show, coop, onClose, onSubmit,
}: {
  show: boolean,
  onClose: () => void,
  onSubmit: (name: string) => void,
  coop: any
}) {
  const [errorMessage, setErrorMessage] = useState('');
  const [disabled, setDisabled] = useState(false);
  const [coopName, setCoopName] = useState('');

  const changeName = (value) => {
    // eslint-disable-next-line no-useless-escape
    const format = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;

    const str = value.trim();
    if (format.test(str)) {
      return;
    }

    setDisabled(str.length < 3);
    setErrorMessage('');
    setCoopName(value);
  };

  const onSubmitName = () => {
    const name = coopName.trim();

    const wordArr = name.split(' ');
    if (
      wordArr.find((word) => OPENSIVE_WORDS.indexOf(word.toLowerCase()) >= 0)
    ) {
      setErrorMessage('The name you submitted was flagged for containing an offensive word. Please try again.');
      return;
    }

    onSubmit(name);
  };
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.CHANGE_COOP_NAME' });

  useEffect(() => {
    if (coop) {
      setCoopName(coop.name);
    }
  }, [coop]);

  return (
    <Modal
      size="lg"
      centered
      dialogClassName="my-modal-md coop-name-modal"
      show={show}
      onHide={() => onClose()}
    >
      <Modal.Body>
        <div className="p-3">
          <h3 className="text-center mb-3">
            {t('RENAME')}
            {' '}
            {coop.name}
          </h3>
          <p>
            {t('ENTER_NAME')}
          </p>
          {!!errorMessage && <p className="text-danger">{errorMessage}</p>}
          <input
            type="text"
            className="form-control"
            minLength={3}
            maxLength={20}
            value={coopName}
            onChange={(e) => changeName(e.target.value)}
            onBlur={() => setCoopName(coopName.trim())}
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="footer-btn">
          <button
            type="button"
            className="btn btn-filter-modal"
            disabled={disabled}
            onClick={onSubmitName}
          >
            {t('RENAME')}
          </button>
          <button type="button" className="btn btn-reset" onClick={onClose}>
            {t('CANCEL')}
          </button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}
