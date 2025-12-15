import React, { useState, useEffect } from 'react';
import { apartmentApi } from '../services/api';
import './ApartmentDetail.css';

const ApartmentDetail = ({ apartmentId }) => {
  const [apartmentDetail, setApartmentDetail] = useState(null);
  const [selectedAreaType, setSelectedAreaType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    setSelectedAreaType(null);

    apartmentApi.getApartmentDetail(apartmentId)
      .then(function(detail) {
        setApartmentDetail(detail);
        setIsLoading(false);
      })
      .catch(function(err) {
        setError('아파트 정보를 불러오는데 실패했습니다.');
        console.error('Failed to fetch apartment detail:', err);
        setIsLoading(false);
      });
  }, [apartmentId]);

  const handleAreaTypeClick = (areaType) => {
    setSelectedAreaType(areaType);
  };

  if (isLoading) {
    return (
      <div className="apartment-detail loading">
        <div className="loading-spinner"></div>
        <p>아파트 정보를 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="apartment-detail error">
        <p>{error}</p>
      </div>
    );
  }

  if (!apartmentDetail) {
    return null;
  }

  return (
    <div className="apartment-detail">
      {/* 아파트 기본 정보 */}
      <div className="apartment-info">
        <h2 className="complex-name">{apartmentDetail.complexName}</h2>
        <div className="address-info">
          <p className="road-address">
            <span className="label">도로명:</span> {apartmentDetail.roadAddress}
          </p>
          <p className="lot-address">
            <span className="label">지번:</span> {apartmentDetail.lotAddress}
          </p>
        </div>
      </div>

      {/* 평형 선택 */}
      <div className="area-types-section">
        <h3 className="section-title">평형 선택</h3>
        <div className="area-types-grid">
          {apartmentDetail.areaTypes.map((areaType) => (
            <button
              key={areaType.areaType}
              className={`area-type-button ${
                selectedAreaType && selectedAreaType.areaType === areaType.areaType ? 'active' : ''
              }`}
              onClick={() => handleAreaTypeClick(areaType)}
            >
              {areaType.areaType}
            </button>
          ))}
        </div>
      </div>
      {/* 평면도 이미지 */}
      {selectedAreaType && (
        <div className="floor-plan-section">
          <h3 className="section-title">
            평면도 - {selectedAreaType.areaType}
          </h3>
          <div className="floor-plan-image-wrapper">
            <img
              src={selectedAreaType.imgSourceUrl}
              alt={`${apartmentDetail.complexName} ${selectedAreaType.areaType} 평면도`}
              className="floor-plan-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400?text=평면도+이미지';
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ApartmentDetail;
