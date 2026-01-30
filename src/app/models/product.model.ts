/**
 * Product Model
 * 
 * Represents a single product in the MyStore eCommerce application.
 * This interface defines the structure of product data fetched from
 * the JSON data file or external API.
 * 
 * @interface Product
 */
export interface Product {
  /**
   * Unique identifier for the product
   * @type {number}
   */
  id: number;

  /**
   * Product name/title displayed to users
   * @type {string}
   */
  name: string;

  /**
   * Brief description of the product
   * @type {string}
   */
  description: string;

  /**
   * Product price in USD
   * @type {number}
   */
  price: number;

  /**
   * URL to product image/thumbnail
   * @type {string}
   */
  image: string;
}

/**
 * Cart Item Model
 * 
 * Extends the Product interface to include cart-specific properties
 * like quantity when a product is added to the shopping cart.
 * 
 * @interface CartItem
 * @extends Product
 */
export interface CartItem extends Product {
  /**
   * Quantity of this product in the cart
   * @type {number}
   */
  quantity: number;
}

/**
 * Helper class for product-related operations
 * Provides utility methods for product manipulation and calculations
 */
export class ProductUtils {
  /**
   * Calculates the total price for a cart item
   * @param {CartItem} item - The cart item to calculate total for
   * @returns {number} Total price (price × quantity)
   */
  static getCartItemTotal(item: CartItem): number {
    return item.price * item.quantity;
  }

  /**
   * Validates if a product object has all required fields
   * @param {any} product - The object to validate
   * @returns {boolean} True if product is valid, false otherwise
   */
  static isValidProduct(product: any): boolean {
    return (
      product &&
      typeof product.id === 'number' &&
      typeof product.name === 'string' &&
      typeof product.description === 'string' &&
      typeof product.price === 'number' &&
      typeof product.image === 'string' &&
      product.price >= 0
    );
  }

  /**
   * Validates if a cart item has all required fields
   * @param {any} item - The object to validate
   * @returns {boolean} True if cart item is valid, false otherwise
   */
  static isValidCartItem(item: any): boolean {
    return (
      ProductUtils.isValidProduct(item) &&
      typeof item.quantity === 'number' &&
      item.quantity > 0 &&
      item.quantity === Math.floor(item.quantity)
    );
  }

  /**
   * Creates a CartItem from a Product
   * @param {Product} product - The product to convert
   * @param {number} quantity - Initial quantity in cart (default: 1)
   * @returns {CartItem} A new CartItem with the given product and quantity
   */
  static createCartItem(product: Product, quantity: number = 1): CartItem {
    return {
      ...product,
      quantity
    };
  }
}
