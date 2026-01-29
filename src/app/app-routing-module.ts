
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Cart } from './components/cart/cart';
import { Order } from './components/order/order';
import { Menu } from './components/menu/menu';
import { DishDetail } from './components/dish-detail/dish-detail';

const routes: Routes = [
{path:'',component:Home},
{path:'menu',component:Menu},
{ path: 'dish/:id', component:DishDetail },

{path:'cart',component:Cart},
{path:'order',component:Order},



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
