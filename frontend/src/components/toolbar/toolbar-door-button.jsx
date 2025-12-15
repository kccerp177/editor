import React from 'react';
import PropTypes from 'prop-types';
import { FaDoorOpen } from 'react-icons/fa';
import ToolbarButton from './toolbar-button';

export default function ToolbarDoorButton({state}, {catalog, holesActions, projectActions, translator}) {
  
  const handleDoorClick = (e) => {
    e.preventDefault();
    
    // 카테고리에서 문 요소 찾기
    let doorElement = null;
    
    // root 카테고리에서 door 또는 doorDouble 찾기
    try {
      const rootCategory = catalog.getCategory('root');
      if (rootCategory && rootCategory.elements) {
        const elements = Array.isArray(rootCategory.elements) ? rootCategory.elements : rootCategory.elements.toArray();
        for (let i = 0; i < elements.length; i++) {
          const el = elements[i];
          if (el.prototype === 'holes' && (el.name === 'door' || el.name === 'doorDouble')) {
            doorElement = el;
            break;
          }
        }
      }
    } catch(e) {
      // root 카테고리를 찾을 수 없음
    }
    
    // doors 카테고리에서 찾기
    if (!doorElement) {
      try {
        const doorsCategory = catalog.getCategory('doors');
        if (doorsCategory && doorsCategory.elements) {
          const elements = Array.isArray(doorsCategory.elements) ? doorsCategory.elements : doorsCategory.elements.toArray();
          if (elements.length > 0) {
            doorElement = elements[0]; // 첫 번째 문 요소 사용
          }
        }
      } catch(e) {
        // doors 카테고리를 찾을 수 없음
      }
    }
    
    // elements에서 직접 찾기
    if (!doorElement) {
      const doorNames = ['door', 'doorDouble', 'slidingDoor'];
      for (let i = 0; i < doorNames.length; i++) {
        if (catalog.elements && catalog.elements.has && catalog.elements.has(doorNames[i])) {
          doorElement = catalog.elements.get(doorNames[i]);
          break;
        }
      }
    }
    
    if (doorElement) {
      holesActions.selectToolDrawingHole(doorElement.name);
      projectActions.pushLastSelectedCatalogElementToHistory(doorElement);
    } else {
      // 기본적으로 'door'이라는 이름으로 시도
      holesActions.selectToolDrawingHole('door');
    }
  };

  return (
    <ToolbarButton 
      active={false} 
      tooltip={translator.t('Draw Door')} 
      onClick={handleDoorClick}
    >
      <FaDoorOpen />
    </ToolbarButton>
  );
}

ToolbarDoorButton.propTypes = {
  state: PropTypes.object.isRequired,
};

ToolbarDoorButton.contextTypes = {
  catalog: PropTypes.object.isRequired,
  translator: PropTypes.object.isRequired,
  holesActions: PropTypes.object.isRequired,
  projectActions: PropTypes.object.isRequired,
};

