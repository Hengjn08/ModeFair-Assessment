package com.modefair.pos.config;

import com.modefair.pos.model.Category;
import com.modefair.pos.model.MenuItem;
import com.modefair.pos.model.Table;
import com.modefair.pos.repository.CategoryRepository;
import com.modefair.pos.repository.MenuItemRepository;
import com.modefair.pos.repository.TableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private TableRepository tableRepository;

    @Override
    public void run(String... args) throws Exception {
        // Check if data already exists
        if (categoryRepository.count() == 0) {
            seedData();
        }
    }

    private void seedData() {
        // Create Categories
        Category mains = new Category();
        mains.setName("Main Course");
        mains.setDisplayOrder(1);
        mains.setIsActive(true);
        mains = categoryRepository.save(mains);

        Category appetizers = new Category();
        appetizers.setName("Appetizers");
        appetizers.setDisplayOrder(2);
        appetizers.setIsActive(true);
        appetizers = categoryRepository.save(appetizers);

        Category beverages = new Category();
        beverages.setName("Beverages");
        beverages.setDisplayOrder(3);
        beverages.setIsActive(true);
        beverages = categoryRepository.save(beverages);

        Category desserts = new Category();
        desserts.setName("Desserts");
        desserts.setDisplayOrder(4);
        desserts.setIsActive(true);
        desserts = categoryRepository.save(desserts);

        // Create Main Course Items
        MenuItem item1 = new MenuItem();
        item1.setCategory(mains);
        item1.setName("Grilled Chicken Breast");
        item1.setDescription("Succulent grilled chicken breast with herbs and garlic");
        item1.setPrice(new BigDecimal("12.99"));
        item1.setPrepType("GRILL");
        item1.setIsActive(true);
        menuItemRepository.save(item1);

        MenuItem item2 = new MenuItem();
        item2.setCategory(mains);
        item2.setName("Pan-Seared Salmon");
        item2.setDescription("Fresh salmon fillet with lemon butter sauce");
        item2.setPrice(new BigDecimal("16.99"));
        item2.setPrepType("GRILL");
        item2.setIsActive(true);
        menuItemRepository.save(item2);

        MenuItem item3 = new MenuItem();
        item3.setCategory(mains);
        item3.setName("Beef Steak");
        item3.setDescription("Premium beef steak cooked to your preference");
        item3.setPrice(new BigDecimal("18.99"));
        item3.setPrepType("GRILL");
        item3.setIsActive(true);
        menuItemRepository.save(item3);

        MenuItem item4 = new MenuItem();
        item4.setCategory(mains);
        item4.setName("Pasta Carbonara");
        item4.setDescription("Classic Italian pasta with bacon and cream sauce");
        item4.setPrice(new BigDecimal("11.99"));
        item4.setPrepType("PREP");
        item4.setIsActive(true);
        menuItemRepository.save(item4);

        // Create Appetizers
        MenuItem app1 = new MenuItem();
        app1.setCategory(appetizers);
        app1.setName("Fried Calamari");
        app1.setDescription("Crispy fried squid rings with marinara sauce");
        app1.setPrice(new BigDecimal("8.99"));
        app1.setPrepType("FRYER");
        app1.setIsActive(true);
        menuItemRepository.save(app1);

        MenuItem app2 = new MenuItem();
        app2.setCategory(appetizers);
        app2.setName("Bruschetta");
        app2.setDescription("Toasted bread with tomato, garlic, and basil");
        app2.setPrice(new BigDecimal("6.99"));
        app2.setPrepType("PREP");
        app2.setIsActive(true);
        menuItemRepository.save(app2);

        MenuItem app3 = new MenuItem();
        app3.setCategory(appetizers);
        app3.setName("Spring Rolls");
        app3.setDescription("Vietnamese style spring rolls with peanut sauce");
        app3.setPrice(new BigDecimal("7.99"));
        app3.setPrepType("FRYER");
        app3.setIsActive(true);
        menuItemRepository.save(app3);

        // Create Beverages
        MenuItem bev1 = new MenuItem();
        bev1.setCategory(beverages);
        bev1.setName("Soft Drinks");
        bev1.setDescription("Coke, Sprite, Fanta - Choose your favorite");
        bev1.setPrice(new BigDecimal("2.99"));
        bev1.setPrepType("DRINKS");
        bev1.setIsActive(true);
        menuItemRepository.save(bev1);

        MenuItem bev2 = new MenuItem();
        bev2.setCategory(beverages);
        bev2.setName("Iced Tea");
        bev2.setDescription("Fresh brewed iced tea with lemon");
        bev2.setPrice(new BigDecimal("3.49"));
        bev2.setPrepType("DRINKS");
        bev2.setIsActive(true);
        menuItemRepository.save(bev2);

        MenuItem bev3 = new MenuItem();
        bev3.setCategory(beverages);
        bev3.setName("Coffee");
        bev3.setDescription("Espresso, Cappuccino, or Latte");
        bev3.setPrice(new BigDecimal("4.49"));
        bev3.setPrepType("DRINKS");
        bev3.setIsActive(true);
        menuItemRepository.save(bev3);

        // Create Desserts
        MenuItem dessert1 = new MenuItem();
        dessert1.setCategory(desserts);
        dessert1.setName("Chocolate Cake");
        dessert1.setDescription("Rich chocolate cake with chocolate frosting");
        dessert1.setPrice(new BigDecimal("5.99"));
        dessert1.setPrepType("PREP");
        dessert1.setIsActive(true);
        menuItemRepository.save(dessert1);

        MenuItem dessert2 = new MenuItem();
        dessert2.setCategory(desserts);
        dessert2.setName("Tiramisu");
        dessert2.setDescription("Italian dessert with mascarpone and espresso");
        dessert2.setPrice(new BigDecimal("6.99"));
        dessert2.setPrepType("PREP");
        dessert2.setIsActive(true);
        menuItemRepository.save(dessert2);

        // Seed tables
        for (int i = 1; i <= 15; i++) {
            Table table = new Table();
            table.setTableNumber(i);
            if (i <= 5) {
                table.setCapacity(2);
            } else if (i <= 10) {
                table.setCapacity(4);
            } else if (i <= 13) {
                table.setCapacity(6);
            } else {
                table.setCapacity(8);
            }
            table.setStatus("VACANT");
            tableRepository.save(table);
        }

        System.out.println("✅ Seed data loaded successfully!");
    }
}
