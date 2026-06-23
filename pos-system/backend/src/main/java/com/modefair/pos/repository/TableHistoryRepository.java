package com.modefair.pos.repository;

import com.modefair.pos.model.TableHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TableHistoryRepository extends JpaRepository<TableHistory, Long> {
    List<TableHistory> findByTableIdOrderByTimestampDesc(Long tableId);
}
