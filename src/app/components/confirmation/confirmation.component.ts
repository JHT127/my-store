import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.css'
})
export class ConfirmationComponent implements OnInit {
  orderNumber = '';
  total = 0;
  formData: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.formData = navigation.extras.state['orderData'];
      this.total = navigation.extras.state['total'] || 0;
      this.generateOrderNumber();
    } else {
      this.router.navigate(['/products']);
    }
  }

  private generateOrderNumber(): void {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    this.orderNumber = `ORD-${timestamp}-${random}`;
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }
}
