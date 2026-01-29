import { Component, OnInit } from '@angular/core';
import { DishDishService } from '../../services/DishService';
import { Dish } from '../../models/dish.model';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {

cart: CartItem[] = [];

  constructor(private dishService: DishDishService) {}

  ngOnInit(): void {
    this.cart = this.dishService.getCart();
  }
increase(item: CartItem) {
    this.dishService.updateQuantity(
      item.dish.id,
      item.quantity + 1
    );
    this.cart = this.dishService.getCart();
  }

  decrease(item: CartItem) {
    this.dishService.updateQuantity(
      item.dish.id,
      item.quantity - 1
    );
    this.cart = this.dishService.getCart();
  }
 getTotal(): number {
  return this.cart.reduce(
    (total, item) => total + item.dish.price * item.quantity,
    0
  );
}

  removeFromCart(dish: Dish): void {
  this.cart = this.cart.filter(item => item.dish.id !== dish.id);
  this.dishService.clearCart();
  this.cart.forEach(item => this.dishService.addToCart(item.dish));
}

clearCart(): void {
  this.cart = [];
  this.dishService.clearCart();
}



}
