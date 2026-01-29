import { Injectable } from '@angular/core';
import { Dish } from '../models/dish.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root',
})
export class DishDishService {
  // Liste des plats (mock data)
  private dishes: Dish[] = [
    {
      id: 1,
      name: 'Tagine de poulet',
      description: 'Poulet aux citrons confits',
      price: 120,
      image: '/images/tajine.jpg',
    },
    {
      id: 2,
      name: 'Couscous Royal',
      description: 'Couscous avec légumes et viandes',
      price: 130,
      image: '/images/couscous.webp',
    },
    {
      id: 3,
      name: 'Pastilla Maison',
      description: 'Feuilleté sucré-salé au poulet et amandes',
      price: 110,
      image: '/images/pastilla.jpg',
    },
    {
      id: 4,
      name: 'Tanjia Marrakchia',
      description: 'Le plat de viande mijoté marocain authentique',
      price: 120,
      image: '/images/tanjia.webp',
    },
  ];

  private cart: CartItem[] = [];
  private orders: any[] = [];

  constructor() {
    // Charger panier depuis localStorage si existant
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
    }

    // Charger commandes depuis localStorage si existant
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      this.orders = JSON.parse(savedOrders);
    }
  }

  // Obtenir tous les plats
  getDishes(): Dish[] {
    return this.dishes;
  }

  // Obtenir un plat par son id
  getDishById(id: number) {
    return this.dishes.find((d) => d.id === id);
  }

  // Ajouter un plat au panier
  addToCart(dish: Dish, quantity: number = 1) {
    const existingItem = this.cart.find((item) => item.dish.id === dish.id);

    if (existingItem) {
      // ✅ le plat existe → on additionne
      existingItem.quantity += quantity;
    } else {
      // ✅ nouveau plat
      this.cart.push({ dish, quantity });
    }

    this.saveCart();
  }

  // Obtenir le panier complet
  getCart(): CartItem[] {
    return this.cart;
  }
  updateQuantity(dishId: number, quantity: number) {
    const item = this.cart.find((i) => i.dish.id === dishId);

    if (!item) return;

    if (quantity <= 0) {
      // si quantité = 0 → on supprime
      this.cart = this.cart.filter((i) => i.dish.id !== dishId);
    } else {
      item.quantity = quantity;
    }

    this.saveCart();
  }

  // Vider le panier
  removeFromCart(dishId: number) {
    this.cart = this.cart.filter((item) => item.dish.id !== dishId);
    this.saveCart();
  }

  // Sauvegarder panier dans localStorage
  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }
  clearCart() {
    this.cart = [];
    localStorage.removeItem('cart');
  }

  // Passer une commande
  placeOrder(order: { items: any[]; date: Date; total: number }) {
    this.orders.push(order);
    this.saveOrders();
  }

  // Obtenir toutes les commandes
  getOrders() {
    return this.orders;
  }

  // Sauvegarder commandes dans localStorage
  private saveOrders() {
    localStorage.setItem('orders', JSON.stringify(this.orders));
  }
}
