import React from 'react';
import PropTypes from 'prop-types';
import { FaWindowMaximize } from 'react-icons/fa';
import ToolbarButton from './toolbar-button';

export default function ToolbarWindowButton({state}, {catalog, holesActions, projectActions, translator}) {
  
  const handleWindowClick = (e) => {
    e.preventDefault();
    
    // 카테고리에서 창문 요소 찾기
    let windowElement = null;
    
    // root 카테고리에서 window 관련 요소 찾기
    try {
      const rootCategory = catalog.getCategory('root');
      if (rootCategory && rootCategory.elements) {
        const elements = Array.isArray(rootCategory.elements) ? rootCategory.elements : rootCategory.elements.toArray();
        const windowNames = ['window', 'sashWindow', 'venetianBlindWindow', 'windowCurtain'];
        for (let i = 0; i < elements.length; i++) {
          const el = elements[i];
          if (el.prototype === 'holes' && windowNames.indexOf(el.name) !== -1) {
            windowElement = el;
            break;
          }
        }
      }
    } catch(e) {
      // root 카테고리를 찾을 수 없음
    }
    
    // windows 카테고리에서 찾기
    if (!windowElement) {
      try {
        const windowsCategory = catalog.getCategory('windows');
        if (windowsCategory && windowsCategory.elements) {
          const elements = Array.isArray(windowsCategory.elements) ? windowsCategory.elements : windowsCategory.elements.toArray();
          if (elements.length > 0) {
            windowElement = elements[0]; // 첫 번째 창문 요소 사용
          }
        }
      } catch(e) {
        // windows 카테고리를 찾을 수 없음
      }
    }
    
    // elements에서 직접 찾기
    if (!windowElement) {
      const windowNames = ['window', 'sashWindow', 'venetianBlindWindow', 'windowCurtain'];
      for (let i = 0; i < windowNames.length; i++) {
        if (catalog.elements && catalog.elements.has && catalog.elements.has(windowNames[i])) {
          windowElement = catalog.elements.get(windowNames[i]);
          break;
        }
      }
    }
    
    if (windowElement) {
      holesActions.selectToolDrawingHole(windowElement.name);
      projectActions.pushLastSelectedCatalogElementToHistory(windowElement);
    } else {
      // 기본적으로 'window'이라는 이름으로 시도
      holesActions.selectToolDrawingHole('window');
    }
  };

  return (
    <ToolbarButton 
      active={false} 
      tooltip={translator.t('Draw Window')} 
      onClick={handleWindowClick}
    >
      <FaWindowMaximize />
    </ToolbarButton>
  );
}

ToolbarWindowButton.propTypes = {
  state: PropTypes.object.isRequired,
};

ToolbarWindowButton.contextTypes = {
  catalog: PropTypes.object.isRequired,
  translator: PropTypes.object.isRequired,
  holesActions: PropTypes.object.isRequired,
  projectActions: PropTypes.object.isRequired,
};

