import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Modal, Button } from 'react-bootstrap';

import { OPENSIVE_WORDS } from 'src/constant/opensive_words';
import { WalletActions } from 'src/store/common/action';
import { userWalletSelector } from 'src/store/userWallet/selector';
import { useTranslation } from 'react-i18next';

export function ChangeUserName({ modalStatus, handleModalStatus }) {
  const userWallet = useSelector(userWalletSelector);
  const { t, i18n } = useTranslation('translation', { keyPrefix: 'MODALS.CHANGE_USER_NAME' });

  const [flg, setFlg] = useState(1);
  const [btnStatus, setBtnStatus] = useState(true);
  const [mdlTitle, setMdlTitle] = useState<string>(
    t('PLEASE_ENTER_A_NAME'),
  );
  const dispatch = useDispatch();
  const [coopName, setCoopName] = useState('');

  const changeName = (value) => {
    // eslint-disable-next-line no-useless-escape
    const format = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;

    const str = value.trim();
    if (format.test(str)) {
      return;
    }

    setBtnStatus(str.length >= 3);

    setCoopName(value);
  };

  const submitName = () => {
    handleModalStatus(false);

    const str = coopName.trim();

    const wordArr = str.split(' ');
    if (
      wordArr.find((word) => OPENSIVE_WORDS.indexOf(word.toLowerCase()) >= 0)
    ) {
      setFlg(0);
      handleModalStatus(true);
      setMdlTitle(
        t('THE_NAME_YOU_SUBMITTED'),
      );
      return;
    }

    setFlg(1);
    setMdlTitle(t('PLEASE_ENTER_A_NAME'));

    setCoopName(str);

    dispatch(WalletActions.updateAction({
      username: coopName,
    }));
  };

  useEffect(() => {
    if (userWallet?.username) {
      setCoopName(userWallet?.username);
    }
  }, [userWallet]);

  i18n.on('languageChanged', () => {
    setMdlTitle(t('PLEASE_ENTER_A_NAME'));
  });

  return (
    <Modal
      size="lg"
      centered
      dialogClassName="my-modal-md"
      show={modalStatus}
      onHide={() => handleModalStatus(false)}
    >
      <Modal.Body>
        <div className="p-3">
          <h3 className={`text-center mb-3${!flg ? ' text-danger' : ''}`}>
            {mdlTitle}
          </h3>
          <p>
            {' '}
            {t('NAMES_CAN_BE')}
          </p>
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
