import React from 'react';
import PropTypes from 'prop-types';
import { FaSquare } from 'react-icons/fa';
import ToolbarButton from './toolbar-button';

export default function ToolbarWallButton({state}, {catalog, linesActions, projectActions, translator}) {
  
  const handleWallClick = (e) => {
    e.preventDefault();
    
    // 카테고리에서 벽 요소 찾기
    let wallElement = null;
    
    // 직접 elements에서 찾기
    if (catalog.elements && catalog.elements.has && catalog.elements.has('wall')) {
      wallElement = catalog.elements.get('wall');
    }
    
    // root 카테고리에서 찾기
    if (!wallElement) {
      try {
        const rootCategory = catalog.getCategory('root');
        if (rootCategory && rootCategory.elements) {
          const elements = Array.isArray(rootCategory.elements) ? rootCategory.elements : rootCategory.elements.toArray();
          for (let i = 0; i < elements.length; i++) {
            const el = elements[i];
            if (el.prototype === 'lines' && el.name === 'wall') {
              wallElement = el;
              break;
            }
          }
        }
      } catch(e) {
        // root 카테고리를 찾을 수 없음
      }
    }
    
    if (wallElement) {
      linesActions.selectToolDrawingLine('wall');
      projectActions.pushLastSelectedCatalogElementToHistory(wallElement);
    } else {
      // 기본적으로 'wall'이라는 이름으로 시도
      linesActions.selectToolDrawingLine('wall');
    }
  };

  return (
    <ToolbarButton 
      active={false} 
      tooltip={translator.t('Draw Wall')} 
      onClick={handleWallClick}
    >
      <FaSquare />
    </ToolbarButton>
  );
}

ToolbarWallButton.propTypes = {
  state: PropTypes.object.isRequired,
};

ToolbarWallButton.contextTypes = {
  catalog: PropTypes.object.isRequired,
  translator: PropTypes.object.isRequired,
  linesActions: PropTypes.object.isRequired,
  projectActions: PropTypes.object.isRequired,
};

