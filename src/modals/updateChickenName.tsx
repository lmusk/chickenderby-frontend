import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Modal, Button } from 'react-bootstrap';

import { clearChickenError, updateChickenNameRequest } from 'src/store/chicken/reducer';
import { chickenSelector } from 'src/store/chicken/selector';
import { useTranslation } from 'react-i18next';

export function UpdateChickenName({ modalStatus, handleModalStatus }) {
  const { t, i18n } = useTranslation('translation', { keyPrefix: 'MODALS.UPDATE_CHICKEN_NAME' });

  const modalTitle = t('PLEASE_ENTER_YOUR_CHICKEN_NAME');

  const ethChicken = useSelector(chickenSelector);
  const chickenUpdateError = useSelector(
    (state: any) => state.chicken.error,
  );

  const [flg, setFlg] = useState(1);
  const [btnStatus, setBtnStatus] = useState(ethChicken?.name?.length > 0);
  const [mdlTitle, setMdlTitle] = useState(modalTitle);
  const dispatch = useDispatch();
  const [chickenName, setChickenName] = useState('');

  const changeName = (value: string) => {
    const str = value.trim();
    setBtnStatus(str.length >= 3 && str.length <= 20);

    setChickenName(value);
  };

  const submitName = () => {
    handleModalStatus(false);

    const str = chickenName.trim();

    setFlg(1);
    setMdlTitle(modalTitle);

    setChickenName(str);

    dispatch(updateChickenNameRequest({
      chickenId: ethChicken.id,
      name: str,
    }));
  };

  const onCloseModal = () => {
    dispatch(clearChickenError());
    handleModalStatus(false);
  };

  useEffect(() => {
    setChickenName(ethChicken?.name || '');
  }, [ethChicken?.name]);

  useEffect(() => {
    if (chickenUpdateError) {
      handleModalStatus(true);
      setFlg(0);

      const message = chickenUpdateError.data?.message || chickenUpdateError.message;
      setMdlTitle(message);
    }
  }, [chickenUpdateError, handleModalStatus]);

  i18n.on('languageChanged', () => {
    setMdlTitle(t('PLEASE_ENTER_YOUR_CHICKEN_NAME'));
  });

  return (
    <Modal
      size="lg"
      centered
      dialogClassName="my-modal-md"
      show={modalStatus}
      onHide={() => onCloseModal()}
    >
      <Modal.Body>
        <div className="p-3">
          <h3 className={`text-center mb-3${!flg ? ' text-danger' : ''}`}>
            {' '}
            {mdlTitle}
          </h3>
          <p>
            {' '}
            {t('A_CHICKN_CAN_ONLY_BE_NAMED')}
            <br />
            {t('NAMES_MUST_BE')}
          </p>
          <input
            type="text"
            className="form-control"
            minLength={3}
            maxLength={20}
            value={chickenName}
            onChange={(e) => changeName(e.target.value)}
            onBlur={() => setChickenName(chickenName.trim())}
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="text-center w-100">
          <Button
            variant="primary"
            size="lg"
            className="px-4"
            disabled={!btnStatus}
            style={{ width: '250px' }}
            onClick={() => submitName()}
          >
            {t('SUBMIT')}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}
