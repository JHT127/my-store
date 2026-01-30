import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

/**
 * ProductListComponent
 * 
 * Main product listing page for the eCommerce application.
 * Displays all available products in a grid layout with:
 * - Product image, name, and price
 * - Add to cart button with quantity selector
 * - Loading and error states
 * 
 * This is typically the landing page users see first.
 */
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit, OnDestroy {
  /**
   * Array of products to display
   */
  products: Product[] = [];

  /**
   * Loading state indicator
   */
  loading = true;

  /**
   * Error message if product loading fails
   */
  error: string | null = null;

  /**
   * Track selected quantities for each product
   * Key: product ID, Value: quantity
   */
  selectedQuantities: Map<number, number> = new Map();

  /**
   * Track which products are being added to cart (for button state)
   */
  addingToCart: Set<number> = new Set();

  /**
   * Subject for managing subscriptions cleanup
   */
  private destroy$ = new Subject<void>();

  /**
   * Constructor
   * @param {ProductService} productService - Service for fetching products
   * @param {CartService} cartService - Service for managing cart
   */
  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {
    // Initialize quantities map with default value of 1
  }

  /**
   * Angular lifecycle hook - called after component initialization
   * Fetches products from service
   */
  ngOnInit(): void {
    this.loadProducts();
  }

  /**
   * Angular lifecycle hook - called when component is destroyed
   * Cleans up subscriptions to prevent memory leaks
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Loads products from the ProductService
   * Handles loading, error, and success states
   * 
   * @private
   */
  private loadProducts(): void {
    this.loading = true;
    this.error = null;

    this.productService
      .getProducts()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Product[]) => {
          this.products = data;
          // Initialize quantities map
          this.products.forEach(product => {
            this.selectedQuantities.set(product.id, 1);
          });
          this.loading = false;
        },
        error: (err: Error) => {
          this.error = 'Failed to load products. Please refresh the page.';
          console.error('Error loading products:', err);
          this.loading = false;
        }
      });
  }

  /**
   * Gets the selected quantity for a product
   * 
   * @param {number} productId - The product ID
   * @returns {number} The selected quantity (default: 1)
   */
  getQuantity(productId: number): number {
    return this.selectedQuantities.get(productId) || 1;
  }

  /**
   * Updates the selected quantity for a product
   * 
   * @param {number} productId - The product ID
   * @param {number} quantity - The new quantity
   */
  setQuantity(productId: number, quantity: number): void {
    if (quantity > 0) {
      this.selectedQuantities.set(productId, quantity);
    }
  }

  /**
   * Adds a product to the shopping cart
   * Shows feedback to user and updates button state
   * 
   * @param {Product} product - The product to add
   */
  addToCart(product: Product): void {
    try {
      const quantity = this.getQuantity(product.id);
      
      // Show loading state
      this.addingToCart.add(product.id);

      // Add to cart
      this.cartService.addToCart(product, quantity);

      // Reset quantity selector
      this.selectedQuantities.set(product.id, 1);

      // Show success feedback (you can add a toast service here)
      console.log(`Added ${quantity} of "${product.name}" to cart`);

      // Remove loading state after brief delay
      setTimeout(() => {
        this.addingToCart.delete(product.id);
      }, 300);
    } catch (error) {
      console.error('Error adding to cart:', error);
      this.error = 'Failed to add item to cart.';
    }
  }

  /**
   * TrackBy function for *ngFor optimization
   * Improves performance when rendering large lists
   * 
   * @param {number} index - The index of the item in the list
   * @param {Product} item - The product item
   * @returns {number} The product ID for tracking
   */
  trackByProductId(index: number, item: Product): number {
    return item.id;
  }

  /**
   * Retries loading products if there was an error
   */
  retryLoading(): void {
    this.loadProducts();
  }
}
