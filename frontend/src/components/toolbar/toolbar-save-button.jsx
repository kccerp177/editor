import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {FaSave as IconSave} from 'react-icons/fa';
import ToolbarButton from './toolbar-button';
import SaveProjectModal from './save-project-modal';
import { Project } from '../../class/export';

export default function ToolbarSaveButton({state}, {translator}) {
  const [showModal, setShowModal] = useState(false);

  const openModal = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleSave = (title, content) => {
    // Unselect all before saving
    let updatedState = Project.unselectAll(state).updatedState;
    const sceneData = updatedState.get('scene').toJS();

    // Save to server
    fetch('/api/floor-plans', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: title,
        content: content,
        sceneData: sceneData
      })
    })
    .then(function(response) {
      if (!response.ok) {
        throw new Error('저장에 실패했습니다.');
      }
      return response.json();
    })
    .then(function(result) {
      alert('도면이 성공적으로 저장되었습니다.');
      closeModal();
    })
    .catch(function(error) {
      console.error('Save error:', error);
      alert('도면 저장 중 오류가 발생했습니다: ' + error.message);
    });
  };

  return (
    <React.Fragment>
      <ToolbarButton 
        active={false} 
        tooltip={translator.t('Save project')} 
        onClick={openModal}
      >
        <IconSave />
      </ToolbarButton>
      {showModal && (
        <SaveProjectModal
          onSave={handleSave}
          onCancel={closeModal}
        />
      )}
    </React.Fragment>
  );
}

ToolbarSaveButton.propTypes = {
  state: PropTypes.object.isRequired,
};

ToolbarSaveButton.contextTypes = {
  translator: PropTypes.object.isRequired,
};
