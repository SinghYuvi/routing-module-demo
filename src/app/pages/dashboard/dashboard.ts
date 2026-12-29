import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  constructor(
    private router: Router,
    public authService: AuthService,
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/home']);
  }
}
