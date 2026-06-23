package com.modefair.pos.service;

import com.modefair.pos.dto.TableDTO;
import com.modefair.pos.dto.TableHistoryDTO;
import com.modefair.pos.model.Table;
import com.modefair.pos.model.TableHistory;
import com.modefair.pos.repository.TableRepository;
import com.modefair.pos.repository.TableHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TableService {
    
    @Autowired
    private TableRepository tableRepository;
    
    @Autowired
    private TableHistoryRepository tableHistoryRepository;
    
    // Get all tables
    public List<TableDTO> getAllTables() {
        return tableRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    // Get table by ID
    public TableDTO getTableById(Long id) {
        Optional<Table> table = tableRepository.findById(id);
        return table.map(this::convertToDTO).orElse(null);
    }
    
    // Get table by table number
    public TableDTO getTableByNumber(Integer tableNumber) {
        Optional<Table> table = tableRepository.findByTableNumber(tableNumber);
        return table.map(this::convertToDTO).orElse(null);
    }
    
    // Get tables by status
    public List<TableDTO> getTablesByStatus(String status) {
        return tableRepository.findAllByStatusOrderByTableNumber(status).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    // Create table
    public TableDTO createTable(TableDTO tableDTO) {
        Table table = new Table();
        table.setTableNumber(tableDTO.getTableNumber());
        table.setCapacity(tableDTO.getCapacity());
        table.setStatus("VACANT");
        
        Table saved = tableRepository.save(table);
        return convertToDTO(saved);
    }
    
    // Update table status
    public TableDTO updateTableStatus(Long id, String newStatus, String changedBy) {
        Optional<Table> optionalTable = tableRepository.findById(id);
        if (optionalTable.isEmpty()) {
            return null;
        }
        
        Table table = optionalTable.get();
        String oldStatus = table.getStatus();
        table.setStatus(newStatus);
        table.setUpdatedAt(LocalDateTime.now());
        
        Table updated = tableRepository.save(table);
        
        // Record history
        TableHistory history = new TableHistory();
        history.setTable(table);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setChangedBy(changedBy);
        tableHistoryRepository.save(history);
        
        return convertToDTO(updated);
    }
    
    // Assign server to table
    public TableDTO assignServer(Long id, String serverName) {
        Optional<Table> optionalTable = tableRepository.findById(id);
        if (optionalTable.isEmpty()) {
            return null;
        }
        
        Table table = optionalTable.get();
        table.setAssignedServer(serverName);
        table.setUpdatedAt(LocalDateTime.now());
        
        Table updated = tableRepository.save(table);
        return convertToDTO(updated);
    }
    
    // Get table history
    public List<TableHistoryDTO> getTableHistory(Long tableId) {
        return tableHistoryRepository.findByTableIdOrderByTimestampDesc(tableId).stream()
                .map(this::convertHistoryToDTO)
                .collect(Collectors.toList());
    }
    
    // Delete table
    public boolean deleteTable(Long id) {
        if (tableRepository.existsById(id)) {
            tableRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    // Helper method to convert Entity to DTO
    private TableDTO convertToDTO(Table table) {
        return new TableDTO(
                table.getId(),
                table.getTableNumber(),
                table.getCapacity(),
                table.getStatus(),
                table.getAssignedServer(),
                table.getCreatedAt(),
                table.getUpdatedAt()
        );
    }
    
    // Helper method to convert History Entity to DTO
    private TableHistoryDTO convertHistoryToDTO(TableHistory history) {
        return new TableHistoryDTO(
                history.getId(),
                history.getTable().getId(),
                history.getOldStatus(),
                history.getNewStatus(),
                history.getChangedBy(),
                history.getTimestamp()
        );
    }
}
