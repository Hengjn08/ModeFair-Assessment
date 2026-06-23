package com.modefair.pos.service;

import com.modefair.pos.dto.MenuItemDTO;
import com.modefair.pos.model.Category;
import com.modefair.pos.model.MenuItem;
import com.modefair.pos.repository.CategoryRepository;
import com.modefair.pos.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class MenuItemService {
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    // Get all menu items
    public List<MenuItemDTO> getAllMenuItems() {
        return menuItemRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    // Get all active menu items
    public List<MenuItemDTO> getActiveMenuItems() {
        return menuItemRepository.findAllByIsActiveTrue().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    // Get menu item by ID
    public MenuItemDTO getMenuItemById(Long id) {
        Optional<MenuItem> menuItem = menuItemRepository.findById(id);
        return menuItem.map(this::convertToDTO).orElse(null);
    }
    
    // Get menu items by category
    public List<MenuItemDTO> getMenuItemsByCategory(Long categoryId) {
        return menuItemRepository.findByCategoryIdAndIsActiveTrue(categoryId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    // Create menu item
    public MenuItemDTO createMenuItem(MenuItemDTO menuItemDTO) {
        Optional<Category> category = categoryRepository.findById(menuItemDTO.getCategoryId());
        if (category.isEmpty()) {
            return null;
        }
        
        MenuItem menuItem = new MenuItem();
        menuItem.setCategory(category.get());
        menuItem.setName(menuItemDTO.getName());
        menuItem.setDescription(menuItemDTO.getDescription());
        menuItem.setPrice(menuItemDTO.getPrice());
        menuItem.setPrepType(menuItemDTO.getPrepType());
        menuItem.setIsActive(menuItemDTO.getIsActive() != null ? menuItemDTO.getIsActive() : true);
        
        MenuItem saved = menuItemRepository.save(menuItem);
        return convertToDTO(saved);
    }
    
    // Update menu item
    public MenuItemDTO updateMenuItem(Long id, MenuItemDTO menuItemDTO) {
        Optional<MenuItem> optionalMenuItem = menuItemRepository.findById(id);
        if (optionalMenuItem.isEmpty()) {
            return null;
        }
        
        MenuItem menuItem = optionalMenuItem.get();
        
        if (menuItemDTO.getCategoryId() != null) {
            Optional<Category> category = categoryRepository.findById(menuItemDTO.getCategoryId());
            if (category.isPresent()) {
                menuItem.setCategory(category.get());
            }
        }
        
        if (menuItemDTO.getName() != null) {
            menuItem.setName(menuItemDTO.getName());
        }
        if (menuItemDTO.getDescription() != null) {
            menuItem.setDescription(menuItemDTO.getDescription());
        }
        if (menuItemDTO.getPrice() != null) {
            menuItem.setPrice(menuItemDTO.getPrice());
        }
        if (menuItemDTO.getPrepType() != null) {
            menuItem.setPrepType(menuItemDTO.getPrepType());
        }
        if (menuItemDTO.getIsActive() != null) {
            menuItem.setIsActive(menuItemDTO.getIsActive());
        }
        
        MenuItem updated = menuItemRepository.save(menuItem);
        return convertToDTO(updated);
    }
    
    // Delete menu item
    public boolean deleteMenuItem(Long id) {
        if (menuItemRepository.existsById(id)) {
            menuItemRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    // Helper method to convert Entity to DTO
    private MenuItemDTO convertToDTO(MenuItem menuItem) {
        return new MenuItemDTO(
                menuItem.getId(),
                menuItem.getCategory().getId(),
                menuItem.getName(),
                menuItem.getDescription(),
                menuItem.getPrice(),
                menuItem.getPrepType(),
                menuItem.getIsActive()
        );
    }
}
