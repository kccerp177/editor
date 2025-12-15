package com.floorplan.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApartmentDetailResponse {
    private Long id;
    private String complexName;
    private String roadAddress;
    private String lotAddress;
    private List<AreaTypeResponse> areaTypes;
}
