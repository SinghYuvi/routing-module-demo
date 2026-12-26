import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: false,
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  parentPath: string | undefined;
  constructor(private route: ActivatedRoute) {}
  ngOnInit() {
    this.parentPath = this.route.parent?.snapshot.routeConfig?.path;
  }
}
