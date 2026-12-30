import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Products } from './pages/products/products';
import { ProductDetails } from './pages/product-details/product-details';
import { Dashboard } from './pages/dashboard/dashboard';
import { NotFound } from './pages/not-found/not-found';
import { Profile } from './pages/profile/profile';
import { Settings } from './pages/settings/settings';
import { AuthGuard } from './class-based guards/auth.guard';
import { AuthChildGuard } from './class-based guards/auth-child.guard';
import { authGuard } from './functional guards/auth.guard';
import { authChildGuard } from './functional guards/auth-child.guard';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home' },
  { path: 'about', component: About, title: 'About Us' },
  { path: 'products', component: Products, title: 'Products' },
  { path: 'products/:id', component: ProductDetails, title: 'Product Details' },
  {
    path: 'dashboard',
    component: Dashboard,
    title: 'Dashboard',
    // Class-based Auth Guard i.e CanActivate, CanActivateChild
    //canActivate: [AuthGuard],
    //canActivateChild: [AuthChildGuard],

    // Functional Auth Guard i.e CanActivateFn, CanActivateChildFn
    canActivate: [authGuard],
    canActivateChild: [authChildGuard],
    children: [
      {
        path: 'profile',
        component: Profile,
      },
      {
        path: 'settings',
        component: Settings,
      },
    ],
  },
  { path: '**', component: NotFound },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
