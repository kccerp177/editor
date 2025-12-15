package com.floorplan.entity;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Apartment {

    private Long aptId;
    private String aptName;
    private String jibunAddress;
    private String roadAddress;
    private String city;
    private String county;
    private String town;
    private String buildingType;
    private String entranceType;
    private String constructionCompany;
    private String managementOffice;
    private String useYn;
    private LocalDateTime createdDt;
    private LocalDateTime updatedAt;
    private String createdBy;
    private String updatedBy;
    private List<FloorPlan> floorPlans;
}
