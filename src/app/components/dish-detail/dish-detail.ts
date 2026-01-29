import { Component } from '@angular/core';
import { OnInit } from '@angular/core';

import { ActivatedRoute,Router } from '@angular/router';
import { DishDishService } from '../../services/DishService';
import { Dish } from '../../models/dish.model';

@Component({
  selector: 'app-dish-detail',
  standalone: false,
  templateUrl: './dish-detail.html',
  styleUrl: './dish-detail.css',
})
export class DishDetail implements OnInit {
  dish: Dish | undefined;
 quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dishService: DishDishService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.dish = this.dishService.getDishById(id);
  }


increase() {
  this.quantity++;
}

decrease() {
  if (this.quantity > 1) {
    this.quantity--;
  }
}

showToast = false;
toastMessage = '';

addToCart(dish: Dish) {
  this.dishService.addToCart(dish, this.quantity);

  this.toastMessage = `${dish.name} ajouté au panier avec succès 🛒`;
  this.showToast = true;

  setTimeout(() => {
    this.showToast = false;
  }, 2500);
}



  goBack(): void {
    this.router.navigate(['/menu']);
  }
}
