import React from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';
import { FaImage } from 'react-icons/fa';
import {ReactPlannerComponents, ReactPlannerConstants} from 'react-planner';
import FloorPlanApp from '../floorplan/FloorPlanApp';

const {
  MODE_IDLE,
  MODE_2D_ZOOM_IN,
  MODE_2D_ZOOM_OUT,
  MODE_2D_PAN,
  MODE_WAITING_DRAWING_LINE,
  MODE_DRAGGING_LINE,
  MODE_DRAGGING_VERTEX,
  MODE_DRAGGING_ITEM,
  MODE_DRAWING_LINE,
  MODE_DRAWING_HOLE,
  MODE_DRAWING_ITEM,
  MODE_DRAGGING_HOLE,
  MODE_ROTATING_ITEM,
} = ReactPlannerConstants;

const { ToolbarButton } = ReactPlannerComponents.ToolbarComponents;

export default function ToolbarImageLoadButton({mode}, {translator}) {

  const openFloorPlanPopup = event => {
    event.preventDefault();

    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'floor-plan-modal';
    modalOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
    `;

    // Create modal content container
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
      background-color: white;
      width: 90vw;
      height: 90vh;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      position: relative;
      overflow: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
    `;

    // Hide scrollbar for webkit browsers
    const style = document.createElement('style');
    style.textContent = `
      #floor-plan-modal > div::-webkit-scrollbar {
        display: none;
      }
    `;
    document.head.appendChild(style);

    // Create close button
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '×';
    closeButton.style.cssText = `
      position: absolute;
      top: 10px;
      right: 10px;
      width: 40px;
      height: 40px;
      border: none;
      background-color: #f44336;
      color: white;
      font-size: 24px;
      border-radius: 50%;
      cursor: pointer;
      z-index: 10001;
      display: flex;
      justify-content: center;
      align-items: center;
      line-height: 1;
    `;
    closeButton.onclick = () => {
      ReactDOM.unmountComponentAtNode(modalContent);
      document.body.removeChild(modalOverlay);
      document.head.removeChild(style);
    };

    // Assemble modal
    modalContent.appendChild(closeButton);
    modalOverlay.appendChild(modalContent);

    // Add to document
    document.body.appendChild(modalOverlay);

    // Render React component into modal
    ReactDOM.render(<FloorPlanApp />, modalContent);

    // Close modal when clicking outside
    modalOverlay.onclick = (e) => {
      if (e.target === modalOverlay) {
        ReactDOM.unmountComponentAtNode(modalContent);
        document.body.removeChild(modalOverlay);
        document.head.removeChild(style);
      }
    };
  };

  if ([MODE_IDLE,
      MODE_2D_ZOOM_IN,
      MODE_2D_ZOOM_OUT,
      MODE_2D_PAN,
      MODE_WAITING_DRAWING_LINE,
      MODE_DRAGGING_LINE,
      MODE_DRAGGING_VERTEX,
      MODE_DRAGGING_ITEM,
      MODE_DRAWING_LINE,
      MODE_DRAWING_HOLE,
      MODE_DRAWING_ITEM,
      MODE_DRAGGING_HOLE,
      MODE_ROTATING_ITEM].includes(mode)) {

    return (
      <ToolbarButton
        active={false}
        tooltip={translator.t('Load Image from Floor Plan')}
        onClick={openFloorPlanPopup}
      >
        <FaImage/>
      </ToolbarButton>
    );
  }

  return null;
}

ToolbarImageLoadButton.propTypes = {
  mode: PropTypes.string.isRequired,
};

ToolbarImageLoadButton.contextTypes = {
  translator: PropTypes.object.isRequired,
};
