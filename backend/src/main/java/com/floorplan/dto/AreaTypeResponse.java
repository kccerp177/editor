package com.floorplan.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AreaTypeResponse {
    private String areaType;      // 평형명 (apt_area_name)
    private String imgSourceUrl;  // 이미지 소스 URL (img_source_url)
    private String imagePath;     // 이미지 파일 경로 (img_file_path)
}
