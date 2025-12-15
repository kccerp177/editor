package com.floorplan.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class AddressSearchResponse {
    private Long id;
    private String complexName;
    private String roadAddress;
    private String lotAddress;
    private String displayText;

    public AddressSearchResponse(Long id, String complexName, String roadAddress, String lotAddress) {
        this.id = id;
        this.complexName = complexName;
        this.roadAddress = roadAddress;
        this.lotAddress = lotAddress;
        this.displayText = String.format("%s - %s", complexName, roadAddress);
    }
}
