import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem, Product, ProductUtils } from '../models/product.model';

/**
 * CartService
 * 
 * Manages the shopping cart state and operations using RxJS BehaviorSubject.
 * This service is responsible for:
 * - Managing cart items state
 * - Adding and removing items from cart
 * - Updating item quantities
 * - Calculating totals
 * - Clearing the cart
 * 
 * Benefits of using a service:
 * - Centralized state management accessible from any component
 * - Allows sibling components to share data without prop drilling
 * - Persistent cart state during navigation
 * 
 * @Injectable - Marks this class as available for dependency injection
 */
@Injectable({
  providedIn: 'root'
})
export class CartService {
  /**
   * BehaviorSubject that holds the current cart items
   * BehaviorSubject emits the current value to new subscribers
   */
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);

  /**
   * Observable stream of cart items
   * Components subscribe to this to get updates when cart changes
   */
  public cartItems$ = this.cartItemsSubject.asObservable();

  /**
   * BehaviorSubject for cart total price
   * Automatically updated when items change
   */
  private cartTotalSubject = new BehaviorSubject<number>(0);

  /**
   * Observable stream of cart total
   */
  public cartTotal$ = this.cartTotalSubject.asObservable();

  /**
   * BehaviorSubject for cart item count
   * Useful for showing badge on cart icon
   */
  private cartCountSubject = new BehaviorSubject<number>(0);

  /**
   * Observable stream of cart item count
   */
  public cartCount$ = this.cartCountSubject.asObservable();

  /**
   * Constructor
   * Initializes the cart service
   */
  constructor() {
    this.loadCartFromStorage();
  }

  /**
   * Adds a product to the cart
   * 
   * If the product already exists in the cart, increases its quantity.
   * If it's a new product, adds it with the specified quantity.
   * 
   * @param {Product} product - The product to add
   * @param {number} quantity - Quantity to add (default: 1)
   * @throws {Error} If quantity is invalid
   * 
   * @example
   * this.cartService.addToCart(product, 2);
   */
  addToCart(product: Product, quantity: number = 1): void {
    if (quantity <= 0 || quantity !== Math.floor(quantity)) {
      throw new Error('Quantity must be a positive integer');
    }

    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find(item => item.id === product.id);

    let updatedItems: CartItem[];

    if (existingItem) {
      // Item exists, increase quantity
      updatedItems = currentItems.map(item =>
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      // New item, add to cart
      const newCartItem = ProductUtils.createCartItem(product, quantity);
      updatedItems = [...currentItems, newCartItem];
    }

    this.updateCart(updatedItems);
  }

  /**
   * Removes a product from the cart by ID
   * 
   * @param {number} productId - The ID of the product to remove
   * 
   * @example
   * this.cartService.removeFromCart(1);
   */
  removeFromCart(productId: number): void {
    const updatedItems = this.cartItemsSubject.value.filter(
      item => item.id !== productId
    );
    this.updateCart(updatedItems);
  }

  /**
   * Updates the quantity of an item in the cart
   * 
   * Removes the item if quantity is set to 0.
   * 
   * @param {number} productId - The ID of the product
   * @param {number} quantity - The new quantity
   * @throws {Error} If quantity is invalid
   * 
   * @example
   * this.cartService.updateQuantity(1, 5);
   * this.cartService.updateQuantity(1, 0); // Removes item
   */
  updateQuantity(productId: number, quantity: number): void {
    if (quantity < 0 || quantity !== Math.floor(quantity)) {
      throw new Error('Quantity must be a non-negative integer');
    }

    if (quantity === 0) {
      this.removeFromCart(productId);
      return;
    }

    const updatedItems = this.cartItemsSubject.value.map(item =>
      item.id === productId ? { ...item, quantity } : item
    );
    this.updateCart(updatedItems);
  }

  /**
   * Clears all items from the cart
   * 
   * @example
   * this.cartService.clearCart();
   */
  clearCart(): void {
    this.updateCart([]);
  }

  /**
   * Gets the current cart items (snapshot)
   * 
   * @returns {CartItem[]} Current array of cart items
   * 
   * @example
   * const items = this.cartService.getCartItems();
   */
  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  /**
   * Gets the current cart total (snapshot)
   * 
   * @returns {number} Total cart price
   * 
   * @example
   * const total = this.cartService.getCartTotal();
   */
  getCartTotal(): number {
    return this.cartTotalSubject.value;
  }

  /**
   * Gets the current item count in cart (snapshot)
   * 
   * @returns {number} Number of items in cart
   * 
   * @example
   * const count = this.cartService.getCartCount();
   */
  getCartCount(): number {
    return this.cartCountSubject.value;
  }

  /**
   * Internal method to update cart state and emit changes
   * 
   * Updates all cart-related observables and saves to localStorage
   * 
   * @private
   * @param {CartItem[]} items - The updated cart items
   */
  private updateCart(items: CartItem[]): void {
    // Update items
    this.cartItemsSubject.next(items);

    // Calculate and update total
    const total = items.reduce((sum, item) => {
      return sum + ProductUtils.getCartItemTotal(item);
    }, 0);
    this.cartTotalSubject.next(total);

    // Calculate and update count
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    this.cartCountSubject.next(count);

    // Persist to localStorage
    this.saveCartToStorage(items);
  }

  /**
   * Saves cart to browser localStorage for persistence
   * 
   * @private
   * @param {CartItem[]} items - Items to save
   */
  private saveCartToStorage(items: CartItem[]): void {
    try {
      // localStorage is only available on client side, not during SSR
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('cart', JSON.stringify(items));
      }
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error);
    }
  }

  /**
   * Loads cart from browser localStorage on service initialization
   * 
   * @private
   */
  private loadCartFromStorage(): void {
    try {
      // localStorage is only available on client side, not during SSR
      if (typeof localStorage !== 'undefined') {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          const items = JSON.parse(savedCart) as CartItem[];
          // Validate items before loading
          const validItems = items.filter(item => 
            ProductUtils.isValidCartItem(item)
          );
          if (validItems.length > 0) {
            this.updateCart(validItems);
          }
        }
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage:', error);
      // Clear invalid cart data if localStorage is available
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('cart');
      }
    }
  }
}
