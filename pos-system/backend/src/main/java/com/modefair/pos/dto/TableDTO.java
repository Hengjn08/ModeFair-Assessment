package com.modefair.pos.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TableDTO {
    private Long id;
    private Integer tableNumber;
    private Integer capacity;
    private String status;
    private String assignedServer;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
