import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit, OnDestroy {
  product: Product | null = null;
  loading = true;
  error: string | null = null;
  quantity = 1;
  addingToCart = false;

  private destroy$ = new Subject<void>();

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
      const id = Number(params['id']);
      if (id) {
        this.loadProduct(id);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadProduct(id: number): void {
    this.loading = true;
    this.error = null;

    this.productService
      .getProductById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Product | null) => {
          if (data) {
            this.product = data;
            this.quantity = 1;
          } else {
            this.error = 'Product not found';
          }
          this.loading = false;
        },
        error: (err: Error) => {
          this.error = 'Failed to load product details';
          console.error('Error loading product:', err);
          this.loading = false;
        }
      });
  }

  updateQuantity(value: number): void {
    if (value > 0) {
      this.quantity = value;
    }
  }

  addToCart(): void {
    if (!this.product) return;

    this.addingToCart = true;
    try {
      this.cartService.addToCart(this.product, this.quantity);
      setTimeout(() => {
        this.addingToCart = false;
        this.quantity = 1;
      }, 300);
    } catch (error) {
      this.error = 'Failed to add item to cart';
      this.addingToCart = false;
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
