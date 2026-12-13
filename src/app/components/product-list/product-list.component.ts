import { Component, signal } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../services/product.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  
   constructor(private productService: ProductsService) {}
    productData = signal<Product[] | undefined>(undefined);
  
    ngOnInit() {
      this.productService.getProducts().subscribe((data) => {
        this.productData.set(data.products);
      })
    }

}
