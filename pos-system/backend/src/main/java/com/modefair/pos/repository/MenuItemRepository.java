package com.modefair.pos.repository;

import com.modefair.pos.model.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByCategoryId(Long categoryId);
    List<MenuItem> findAllByIsActiveTrue();
    List<MenuItem> findByCategoryIdAndIsActiveTrue(Long categoryId);
}
