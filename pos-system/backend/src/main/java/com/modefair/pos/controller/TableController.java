package com.modefair.pos.controller;

import com.modefair.pos.dto.TableDTO;
import com.modefair.pos.dto.TableHistoryDTO;
import com.modefair.pos.service.TableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/tables")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:8080"})
public class TableController {
    
    @Autowired
    private TableService tableService;
    
    /**
     * GET /tables - Get all tables
     */
    @GetMapping
    public ResponseEntity<List<TableDTO>> getAllTables() {
        List<TableDTO> tables = tableService.getAllTables();
        return ResponseEntity.ok(tables);
    }
    
    /**
     * GET /tables/{id} - Get table by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<TableDTO> getTableById(@PathVariable Long id) {
        TableDTO table = tableService.getTableById(id);
        if (table == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(table);
    }
    
    /**
     * GET /tables/number/{tableNumber} - Get table by table number
     */
    @GetMapping("/number/{tableNumber}")
    public ResponseEntity<TableDTO> getTableByNumber(@PathVariable Integer tableNumber) {
        TableDTO table = tableService.getTableByNumber(tableNumber);
        if (table == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(table);
    }
    
    /**
     * GET /tables/status/{status} - Get tables by status
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<TableDTO>> getTablesByStatus(@PathVariable String status) {
        List<TableDTO> tables = tableService.getTablesByStatus(status);
        return ResponseEntity.ok(tables);
    }
    
    /**
     * POST /tables - Create new table
     */
    @PostMapping
    public ResponseEntity<TableDTO> createTable(@RequestBody TableDTO tableDTO) {
        TableDTO created = tableService.createTable(tableDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
    
    /**
     * PUT /tables/{id}/status - Update table status
     */
    @PutMapping("/{id}/status")
    public ResponseEntity<TableDTO> updateTableStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        String newStatus = request.get("status");
        String changedBy = request.get("changedBy");
        
        TableDTO updated = tableService.updateTableStatus(id, newStatus, changedBy);
        if (updated == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updated);
    }
    
    /**
     * PUT /tables/{id}/assign-server - Assign server to table
     */
    @PutMapping("/{id}/assign-server")
    public ResponseEntity<TableDTO> assignServer(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        String serverName = request.get("serverName");
        
        TableDTO updated = tableService.assignServer(id, serverName);
        if (updated == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updated);
    }
    
    /**
     * GET /tables/{id}/history - Get table history
     */
    @GetMapping("/{id}/history")
    public ResponseEntity<List<TableHistoryDTO>> getTableHistory(@PathVariable Long id) {
        List<TableHistoryDTO> history = tableService.getTableHistory(id);
        return ResponseEntity.ok(history);
    }
    
    /**
     * DELETE /tables/{id} - Delete table
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTable(@PathVariable Long id) {
        boolean deleted = tableService.deleteTable(id);
        if (!deleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}
