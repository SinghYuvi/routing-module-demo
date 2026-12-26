import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private router = inject(Router);
  onLoadAbout() {
    this.router.navigate(['/about']);
  }
  onLoadProduct() {
    this.router.navigateByUrl('/products');
  }
  onLoadDashboard() {
    this.router.navigateByUrl('/dashboard');
  }
}
