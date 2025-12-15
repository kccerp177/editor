package com.floorplan.service;

import com.floorplan.dto.AddressSearchResponse;
import com.floorplan.dto.ApartmentDetailResponse;
import com.floorplan.dto.AreaTypeResponse;
import com.floorplan.entity.Apartment;
import com.floorplan.entity.FloorPlan;
import com.floorplan.mapper.ApartmentMapper;
import com.floorplan.mapper.FloorPlanMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApartmentService {

    private final ApartmentMapper apartmentMapper;
    private final FloorPlanMapper floorPlanMapper;

    @Autowired
    public ApartmentService(ApartmentMapper apartmentMapper,
                           FloorPlanMapper floorPlanMapper) {
        this.apartmentMapper = apartmentMapper;
        this.floorPlanMapper = floorPlanMapper;
    }

    /**
     * 주소로 아파트 검색 (자동완성용)
     */
    public List<AddressSearchResponse> searchByAddress(String query) {
        if (query == null || query.trim().isEmpty()) {
            return List.of();
        }

        List<Apartment> apartments = apartmentMapper.searchByAddressOrName(query.trim());

        return apartments.stream()
                .map(apt -> new AddressSearchResponse(
                        apt.getAptId(),
                        apt.getAptName(),
                        apt.getRoadAddress(),
                        apt.getJibunAddress()
                ))
                .collect(Collectors.toList());
    }

    /**
     * 아파트 ID로 상세 정보 조회 (평형별 평면도 포함)
     */
    public ApartmentDetailResponse getApartmentDetail(Long aptId) {
        // 아파트 기본 정보 조회
        Apartment apartment = apartmentMapper.findByAptId(aptId);

        if (apartment == null) {
            return null;
        }

        // 평면도 목록 조회
        List<FloorPlan> floorPlans = floorPlanMapper.findByAptId(aptId);

        // AreaType DTO로 변환
        List<AreaTypeResponse> areaTypes = floorPlans.stream()
                .map(fp -> new AreaTypeResponse(
                        fp.getAptAreaName(),  // 평형명 (예: "32평", "84A")
                        fp.getImgSourceUrl(), // 이미지 소스 경로
                        fp.getImgFilePath()   // 이미지 경로
                ))
                .collect(Collectors.toList());

        return new ApartmentDetailResponse(
                apartment.getAptId(),
                apartment.getAptName(),
                apartment.getRoadAddress(),
                apartment.getJibunAddress(),
                areaTypes
        );
    }
}
