import { Component, OnInit } from '@angular/core';
import { Dish } from '../../models/dish.model';
import { DishDishService } from '../../services/DishService';

@Component({
  selector: 'app-menu',
    standalone: false,
  templateUrl: './menu.html',
  styleUrl: './menu.css',  // corrigé : styleUrls au pluriel
})
export class Menu implements OnInit {
  dishes: Dish[] = [];

  constructor(private dishService: DishDishService) {}

  ngOnInit(): void {
    this.dishes = this.dishService.getDishes();
  }

 showToast = false;
toastMessage = '';

addToCart(dish: Dish) {
  this.dishService.addToCart(dish, 1);

  this.toastMessage = `${dish.name} ajouté au panier 🛒`;
  this.showToast = true;

  setTimeout(() => {
    this.showToast = false;
  }, 2500);
}

}
