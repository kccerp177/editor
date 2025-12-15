import React, { useState } from 'react';
import PropTypes from 'prop-types';
import * as SharedStyle from '../../shared-style';

const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 10000
};

const modalContentStyle = {
  backgroundColor: 'white',
  width: '500px',
  maxWidth: '90vw',
  borderRadius: '8px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  padding: '20px'
};

const titleStyle = {
  fontSize: '18px',
  fontWeight: 'bold',
  marginBottom: '20px'
};

const inputGroupStyle = {
  marginBottom: '15px'
};

const labelStyle = {
  display: 'block',
  marginBottom: '5px',
  fontSize: '14px',
  fontWeight: '500'
};

const inputStyle = {
  width: '100%',
  padding: '8px',
  fontSize: '14px',
  border: '1px solid #ddd',
  borderRadius: '4px',
  boxSizing: 'border-box'
};

const textareaStyle = {
  ...inputStyle,
  minHeight: '100px',
  resize: 'vertical'
};

const buttonGroupStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '10px',
  marginTop: '20px'
};

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '14px',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
};

const saveButtonStyle = {
  ...buttonStyle,
  backgroundColor: SharedStyle.SECONDARY_COLOR.main,
  color: 'white'
};

const cancelButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#ccc',
  color: '#333'
};

export default function SaveProjectModal({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleContentChange = (e) => {
    setContent(e.target.value);
  };

  const handleSave = () => {
    if (!title.trim()) {
      alert('도면 제목을 입력해주세요.');
      return;
    }
    onSave(title, content);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  return (
    <div style={modalOverlayStyle} onClick={handleOverlayClick}>
      <div style={modalContentStyle}>
        <div style={titleStyle}>도면 저장</div>
        
        <div style={inputGroupStyle}>
          <label style={labelStyle}>도면 제목 *</label>
          <input
            type="text"
            style={inputStyle}
            value={title}
            onChange={handleTitleChange}
            placeholder="도면 제목을 입력하세요"
          />
        </div>

        <div style={inputGroupStyle}>
          <label style={labelStyle}>내용</label>
          <textarea
            style={textareaStyle}
            value={content}
            onChange={handleContentChange}
            placeholder="도면 내용을 입력하세요"
          />
        </div>

        <div style={buttonGroupStyle}>
          <button style={cancelButtonStyle} onClick={onCancel}>
            취소
          </button>
          <button style={saveButtonStyle} onClick={handleSave}>
            저장
          </button>
        </div>
      </div>
    </div>
  );
}

SaveProjectModal.propTypes = {
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired
};

