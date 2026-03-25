package com.ecommerce.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.context.annotation.Bean;
import org.springframework.boot.CommandLineRunner;

import com.ecommerce.backend.model.User;
import com.ecommerce.backend.model.Product;
import com.ecommerce.backend.repository.UserRepository;
import com.ecommerce.backend.repository.ProductRepository;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	CommandLineRunner run(UserRepository userRepo, ProductRepository productRepo) {
		return args -> {

			// Users
			userRepo.save(new User(null, "admin", "123", "ADMIN"));
			userRepo.save(new User(null, "user", "123", "USER"));

			// Products
			productRepo.save(new Product(null, "Laptop", "Dell Laptop", 50000));
			productRepo.save(new Product(null, "Phone", "iPhone", 70000));
			productRepo.save(new Product(null, "Headphones", "Sony", 5000));
		};
	}
}