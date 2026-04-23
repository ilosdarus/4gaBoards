import React, { useCallback } from 'react';
import PropTypes from 'prop-types';

import { Button, ButtonStyle, Popup } from '../Utils';

import * as gs from '../../global.module.scss';
import * as s from './DeleteStep.module.scss';

const DeleteStep = React.memo(({ title, content, buttonContent, onConfirm, onBack, onClose }) => {
  const handleConfirm = useCallback(() => {
    onConfirm();
    if (onClose) {
      onClose();
    }
  }, [onConfirm, onClose]);

  return (
    <>
      <Popup.Header onBack={onBack}>{title}</Popup.Header>
      <Popup.Content>
        <div className={s.content}>{content}</div>
        <div className={gs.controlsCenter}>
          <Button style={ButtonStyle.Cancel} content={buttonContent} onClick={handleConfirm} className={s.deleteButton} />
        </div>
      </Popup.Content>
    </>
  );
});

DeleteStep.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  buttonContent: PropTypes.string.isRequired,
  onConfirm: PropTypes.func.isRequired,
  onBack: PropTypes.func,
  onClose: PropTypes.func,
};

DeleteStep.defaultProps = {
  onBack: undefined,
  onClose: undefined,
};

export default DeleteStep;
