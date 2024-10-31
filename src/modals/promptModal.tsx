import React from 'react';
import { Modal, Button } from 'react-bootstrap';

export function PromptModal({
  open,
  title,
  description,
  secondaryButtonConfirmText = 'Ok',
  confirmButtonText = 'Yes',
  cancelButtonText = 'Cancel',
  cancel,
  confirm,
  secondaryConfirm,
  fontSize = 14,
}: {
  open: boolean
  title: string,
  description: string,
  confirmButtonText?: string,
  secondaryButtonConfirmText?: string,
  cancelButtonText?: string,
  fontSize?: number
  cancel: () => void,
  confirm?: () => void,
  secondaryConfirm?: () => void
}) {
  return (
    <Modal
      centered
      dialogClassName="prompt-modal"
      show={open}
      backdrop="static"
    >
      <Modal.Header>
        <Modal.Title>
          {title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p style={{ fontSize }}>
          {description}
        </p>
      </Modal.Body>
      <Modal.Footer>
        {confirm && (
          <Button
            variant="primary"
            onClick={() => confirm()}
          >
            {confirmButtonText}
          </Button>
        )}
        {secondaryConfirm && (
          <Button
            variant="info"
            onClick={() => secondaryConfirm()}
          >
            {secondaryButtonConfirmText}
          </Button>
        )}
        <Button
          variant="danger"
          onClick={() => cancel()}
        >
          {cancelButtonText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
