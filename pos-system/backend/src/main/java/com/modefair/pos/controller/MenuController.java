package com.modefair.pos.controller;

import com.modefair.pos.dto.CategoryDTO;
import com.modefair.pos.dto.MenuItemDTO;
import com.modefair.pos.service.CategoryService;
import com.modefair.pos.service.MenuItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/menu")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:8080"})
public class MenuController {
    
    @Autowired
    private CategoryService categoryService;
    
    @Autowired
    private MenuItemService menuItemService;
    
    // ==================== CATEGORY ENDPOINTS ====================
    
    /**
     * GET /menu/categories - Get all categories
     */
    @GetMapping("/categories")
    public ResponseEntity<List<CategoryDTO>> getAllCategories() {
        List<CategoryDTO> categories = categoryService.getAllCategories();
        return ResponseEntity.ok(categories);
    }
    
    /**
     * GET /menu/categories/active - Get all active categories
     */
    @GetMapping("/categories/active")
    public ResponseEntity<List<CategoryDTO>> getActiveCategories() {
        List<CategoryDTO> categories = categoryService.getActiveCategories();
        return ResponseEntity.ok(categories);
    }
    
    /**
     * GET /menu/categories/{id} - Get category by ID
     */
    @GetMapping("/categories/{id}")
    public ResponseEntity<CategoryDTO> getCategoryById(@PathVariable Long id) {
        CategoryDTO category = categoryService.getCategoryById(id);
        if (category == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(category);
    }
    
    /**
     * POST /menu/categories - Create new category
     */
    @PostMapping("/categories")
    public ResponseEntity<CategoryDTO> createCategory(@RequestBody CategoryDTO categoryDTO) {
        CategoryDTO created = categoryService.createCategory(categoryDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
    
    /**
     * PUT /menu/categories/{id} - Update category
     */
    @PutMapping("/categories/{id}")
    public ResponseEntity<CategoryDTO> updateCategory(@PathVariable Long id, @RequestBody CategoryDTO categoryDTO) {
        CategoryDTO updated = categoryService.updateCategory(id, categoryDTO);
        if (updated == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updated);
    }
    
    /**
     * DELETE /menu/categories/{id} - Delete category
     */
    @DeleteMapping("/categories/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        boolean deleted = categoryService.deleteCategory(id);
        if (!deleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
    
    // ==================== MENU ITEM ENDPOINTS ====================
    
    /**
     * GET /menu/items - Get all menu items
     */
    @GetMapping("/items")
    public ResponseEntity<List<MenuItemDTO>> getAllMenuItems() {
        List<MenuItemDTO> items = menuItemService.getAllMenuItems();
        return ResponseEntity.ok(items);
    }
    
    /**
     * GET /menu/items/active - Get all active menu items
     */
    @GetMapping("/items/active")
    public ResponseEntity<List<MenuItemDTO>> getActiveMenuItems() {
        List<MenuItemDTO> items = menuItemService.getActiveMenuItems();
        return ResponseEntity.ok(items);
    }
    
    /**
     * GET /menu/items/{id} - Get menu item by ID
     */
    @GetMapping("/items/{id}")
    public ResponseEntity<MenuItemDTO> getMenuItemById(@PathVariable Long id) {
        MenuItemDTO item = menuItemService.getMenuItemById(id);
        if (item == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(item);
    }
    
    /**
     * GET /menu/items/category/{categoryId} - Get menu items by category
     */
    @GetMapping("/items/category/{categoryId}")
    public ResponseEntity<List<MenuItemDTO>> getMenuItemsByCategory(@PathVariable Long categoryId) {
        List<MenuItemDTO> items = menuItemService.getMenuItemsByCategory(categoryId);
        return ResponseEntity.ok(items);
    }
    
    /**
     * POST /menu/items - Create new menu item
     */
    @PostMapping("/items")
    public ResponseEntity<MenuItemDTO> createMenuItem(@RequestBody MenuItemDTO menuItemDTO) {
        MenuItemDTO created = menuItemService.createMenuItem(menuItemDTO);
        if (created == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
    
    /**
     * PUT /menu/items/{id} - Update menu item
     */
    @PutMapping("/items/{id}")
    public ResponseEntity<MenuItemDTO> updateMenuItem(@PathVariable Long id, @RequestBody MenuItemDTO menuItemDTO) {
        MenuItemDTO updated = menuItemService.updateMenuItem(id, menuItemDTO);
        if (updated == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updated);
    }
    
    /**
     * DELETE /menu/items/{id} - Delete menu item
     */
    @DeleteMapping("/items/{id}")
    public ResponseEntity<Void> deleteMenuItem(@PathVariable Long id) {
        boolean deleted = menuItemService.deleteMenuItem(id);
        if (!deleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}
