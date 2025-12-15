package com.floorplan.mapper;

import com.floorplan.entity.Apartment;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ApartmentMapper {

    /**
     * 주소(도로명 또는 지번) 또는 아파트명으로 검색
     * use_yn = 'Y'인 것만 조회
     */
    List<Apartment> searchByAddressOrName(@Param("query") String query);

    /**
     * apt_id로 사용중인 아파트 조회
     */
    Apartment findByAptId(@Param("aptId") Long aptId);
}
