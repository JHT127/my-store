import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Product } from '../models/product.model';

/**
 * ProductService
 * 
 * Handles all product-related HTTP requests and data management.
 * This service is responsible for:
 * - Fetching products from the data source (JSON file)
 * - Caching products to reduce HTTP requests
 * - Error handling for failed requests
 * 
 * @Injectable - Marks this class as available for dependency injection
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  /**
   * Path to the products data file
   */
  private readonly PRODUCTS_URL = '/assets/data/products.json';

  /**
   * Cache for products to avoid redundant HTTP requests
   */
  private productsCache: Product[] | null = null;

  /**
   * Constructor
   * @param {HttpClient} http - Angular HTTP client for making requests
   */
  constructor(private http: HttpClient) {}

  /**
   * Fetches all products from the data source
   * 
   * If products are already cached, returns the cached data.
   * Otherwise, makes an HTTP GET request to fetch products.
   * 
   * @returns {Observable<Product[]>} Observable containing array of products
   * 
   * @example
   * this.productService.getProducts().subscribe({
   *   next: (products) => this.products = products,
   *   error: (error) => console.error('Error loading products:', error)
   * });
   */
  getProducts(): Observable<Product[]> {
    if (this.productsCache) {
      return new Observable(observer => {
        observer.next(this.productsCache!);
        observer.complete();
      });
    }

    return this.http.get<Product[]>(this.PRODUCTS_URL).pipe(
      tap(products => {
        this.productsCache = products;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Fetches a single product by ID
   * 
   * First checks the cache, then fetches all products if not cached.
   * Returns null if product is not found.
   * 
   * @param {number} id - The product ID to fetch
   * @returns {Observable<Product | null>} Observable containing the product or null
   * 
   * @example
   * this.productService.getProductById(1).subscribe(product => {
   *   if (product) {
   *     console.log('Found product:', product.name);
   *   }
   * });
   */
  getProductById(id: number): Observable<Product | null> {
    return new Observable(observer => {
      this.getProducts().subscribe({
        next: (products) => {
          const product = products.find(p => p.id === id) || null;
          observer.next(product);
          observer.complete();
        },
        error: (error) => observer.error(error)
      });
    });
  }

  /**
   * Clears the products cache
   * 
   * Useful for refreshing data or testing purposes.
   * Next call to getProducts() will fetch fresh data.
   */
  clearCache(): void {
    this.productsCache = null;
  }

  /**
   * Handles HTTP errors and returns a user-friendly error message
   * 
   * @private
   * @param {HttpErrorResponse} error - The HTTP error response
   * @returns {Observable<never>} Observable that throws an error
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred while fetching products';

    if (error.error instanceof ErrorEvent) {
      // Client-side error (network error, JSON parsing error, etc.)
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
