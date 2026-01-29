import { Component, OnInit } from '@angular/core';
import { DishDishService } from '../../services/DishService';
import { Dish } from '../../models/dish.model';
import { CartItem } from '../../models/cart-item.model';
@Component({
  selector: 'app-order',
    standalone: false,
  templateUrl: './order.html',
  styleUrls: ['./order.css'],
})
export class Order implements OnInit {
  customerName = '';
  customerAddress = '';
cart: CartItem[] = [];
  total = 0;
  orderPlaced = false;

  constructor(private dishService: DishDishService) {}

  ngOnInit(): void {
    this.cart = this.dishService.getCart();
  //  this.total = this.cart.reduce((sum, item) => sum + item.dish.price, 0);
  }

  placeOrder(): void {
    if (this.cart.length === 0) {
      alert('Votre panier est vide.');
      return;
    }

    const order = {
      customerName: this.customerName,
      customerAddress: this.customerAddress,
      items: this.cart,
      date: new Date(),
      total: this.total,
    };

    this.dishService.placeOrder(order);
    this.dishService.clearCart();
    this.cart = [];

    this.orderPlaced = true;
    this.customerName = '';
    this.customerAddress = '';
  }
  getTotal(): number {
  return this.cart.reduce(
    (total, item) => total + item.dish.price * item.quantity,
    0
  );
}
}
