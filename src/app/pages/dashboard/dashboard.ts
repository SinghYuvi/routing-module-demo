import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}
  onProfile() {
    this.router.navigate(['profile'], { relativeTo: this.route });
  }
  onSettings() {
    this.router.navigate(['settings'], { relativeTo: this.route });
  }
}
