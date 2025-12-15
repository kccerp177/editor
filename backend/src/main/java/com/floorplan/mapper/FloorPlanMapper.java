package com.floorplan.mapper;

import com.floorplan.entity.FloorPlan;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface FloorPlanMapper {

    /**
     * 특정 아파트의 평면도 목록 조회 (use_yn = 'Y')
     */
    List<FloorPlan> findByAptId(@Param("aptId") Long aptId);
}
