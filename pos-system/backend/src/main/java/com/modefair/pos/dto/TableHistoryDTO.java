package com.modefair.pos.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TableHistoryDTO {
    private Long id;
    private Long tableId;
    private String oldStatus;
    private String newStatus;
    private String changedBy;
    private LocalDateTime timestamp;
}
