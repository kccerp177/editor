import React, { useState } from 'react';
import AddressSearch from './components/AddressSearch';
import ApartmentDetail from './components/ApartmentDetail';
import './FloorPlanApp.css';

const FloorPlanApp = () => {
  const [selectedApartmentId, setSelectedApartmentId] = useState(null);

  return (
    <div className="floor-plan-app">
      <header className="floor-plan-header">
        <h1 className="floor-plan-title">아파트 평면도 검색</h1>
        <p className="floor-plan-description">
          주소나 아파트명을 입력하여 평면도를 확인하세요
        </p>
      </header>

      <main className="floor-plan-main">
        <section className="search-section">
          <AddressSearch onSelectAddress={setSelectedApartmentId} />
        </section>

        {selectedApartmentId && (
          <section className="detail-section">
            <ApartmentDetail apartmentId={selectedApartmentId} />
          </section>
        )}
      </main>
    </div>
  );
};

export default FloorPlanApp;
