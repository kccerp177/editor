package com.floorplan.entity;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FloorPlan {

    private Long aptAreaId;
    private Long aptId;
    private String aptAreaName;
    private String aptComplexName;
    private BigDecimal exclusiveAreaPy;
    private BigDecimal exclusiveAreaM2;
    private BigDecimal supplyAreaPy;
    private BigDecimal supplyAreaM2;
    private Integer roomCnt;
    private Integer bathroomCnt;
    private String imgSourceUrl;
    private String imgFilePath;
    private String floorJson2d;
    private String useYn;
    private LocalDateTime createdDt;
    private LocalDateTime updatedAt;
    private String createdBy;
    private String updatedBy;
}
