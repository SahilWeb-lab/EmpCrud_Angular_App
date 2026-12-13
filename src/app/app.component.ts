import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ProductsService } from './services/products.service';
import { Product } from './services/product.model';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {

  constructor(private productService: ProductsService) {}
  productData = signal<Product[] | undefined>(undefined);

  ngOnInit() {
    this.productService.getProducts().subscribe((data) => {
      this.productData.set(data.products);
    })
  }
}
