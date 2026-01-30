import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

export interface CheckoutData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit, OnDestroy {
  formData: CheckoutData = {
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  };

  cartTotal = 0;
  submitting = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cartTotal$.pipe(takeUntil(this.destroy$)).subscribe(total => {
      this.cartTotal = total;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  isFormValid(): boolean {
    return (
      this.formData.firstName.trim().length > 0 &&
      this.formData.lastName.trim().length > 0 &&
      this.isValidEmail(this.formData.email) &&
      this.formData.address.trim().length > 0 &&
      this.formData.city.trim().length > 0 &&
      this.formData.state.trim().length > 0 &&
      this.formData.zipCode.trim().length > 0 &&
      this.isValidCardNumber(this.formData.cardNumber) &&
      this.formData.cardName.trim().length > 0 &&
      this.isValidExpiryDate(this.formData.expiryDate) &&
      this.formData.cvv.length === 3
    );
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private isValidCardNumber(cardNumber: string): boolean {
    const cleanNumber = cardNumber.replace(/\s/g, '');
    return cleanNumber.length === 16 && /^\d+$/.test(cleanNumber);
  }

  private isValidExpiryDate(expiryDate: string): boolean {
    return /^\d{2}\/\d{2}$/.test(expiryDate);
  }

  onSubmit(): void {
    if (!this.isFormValid()) {
      this.error = 'Please fill in all fields correctly';
      return;
    }

    this.submitting = true;
    this.error = null;

    setTimeout(() => {
      try {
        this.cartService.clearCart();
        this.submitting = false;
        this.router.navigate(['/confirmation'], {
          state: { orderData: this.formData, total: this.cartTotal * 1.1 }
        });
      } catch (err) {
        this.error = 'An error occurred during checkout. Please try again.';
        this.submitting = false;
      }
    }, 1000);
  }

  goBack(): void {
    this.router.navigate(['/cart']);
  }

  formatCardNumber(event: any): void {
    let value = event.target.value.replace(/\s/g, '').replace(/\D/g, '');
    value = value.replace(/(\d{4})/g, '$1 ').trim();
    this.formData.cardNumber = value;
  }

  formatExpiryDate(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    this.formData.expiryDate = value;
  }

  formatCVV(event: any): void {
    this.formData.cvv = event.target.value.replace(/\D/g, '').substring(0, 3);
  }
}
