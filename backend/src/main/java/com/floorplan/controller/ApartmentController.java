package com.floorplan.controller;

import com.floorplan.dto.AddressSearchResponse;
import com.floorplan.dto.ApartmentDetailResponse;
import com.floorplan.service.ApartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/apartments")
@CrossOrigin(origins = "*")  // 개발 환경용, 프로덕션에서는 특정 도메인으로 제한
public class ApartmentController {

    private final ApartmentService apartmentService;

    @Autowired
    public ApartmentController(ApartmentService apartmentService) {
        this.apartmentService = apartmentService;
    }

    /**
     * 주소 검색 (자동완성)
     * GET /api/apartments/search?query=강남
     */
    @GetMapping("/search")
    public ResponseEntity<List<AddressSearchResponse>> searchAddress(
            @RequestParam(required = false, defaultValue = "") String query) {

        if (query.trim().isEmpty()) {
            return ResponseEntity.ok(List.of());
        }

        List<AddressSearchResponse> results = apartmentService.searchByAddress(query);
        return ResponseEntity.ok(results);
    }

    /**
     * 아파트 상세 정보 조회 (평형별 평면도 포함)
     * GET /api/apartments/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApartmentDetailResponse> getApartmentDetail(@PathVariable Long id) {
        ApartmentDetailResponse detail = apartmentService.getApartmentDetail(id);

        if (detail == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(detail);
    }
}
