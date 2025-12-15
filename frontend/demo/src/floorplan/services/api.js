const API_BASE_URL = 'http://localhost:8080/api';

export const apartmentApi = {
  /**
   * 주소로 아파트 검색 (자동완성)
   */
  searchAddress: function(query) {
    if (!query.trim()) {
      return Promise.resolve([]);
    }

    return fetch(
      API_BASE_URL + '/apartments/search?query=' + encodeURIComponent(query)
    )
      .then(function(response) {
        if (!response.ok) {
          throw new Error('주소 검색에 실패했습니다.');
        }
        return response.json();
      })
      .catch(function(error) {
        console.error('Address search error:', error);
        throw error;
      });
  },

  /**
   * 아파트 상세 정보 조회
   */
  getApartmentDetail: function(id) {
    return fetch(API_BASE_URL + '/apartments/' + id)
      .then(function(response) {
        if (!response.ok) {
          throw new Error('아파트 정보를 불러오는데 실패했습니다.');
        }
        return response.json();
      })
      .catch(function(error) {
        console.error('Apartment detail error:', error);
        throw error;
      });
  },
};
