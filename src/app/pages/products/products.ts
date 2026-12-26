import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  category: string | null = null;
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Snapshot - read the parameter using only inside ngOnInit(), the value is assigned once.
    //this.category = this.route.snapshot.queryParamMap.get('category');

    // subscribe - is an Observable that emits updated parameters, allowing the component to react to changes.
    //this.route.queryParamMap.subscribe((params) => {
    //this.category = params.get('category');
    //});
  }
}
