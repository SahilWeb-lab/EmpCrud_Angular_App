import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../services/product.model';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  constructor(private route : ActivatedRoute, private productService : ProductsService) {} 

  productData = signal<Product | undefined>(undefined);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.productService.getProducts().subscribe((data) => {
      const product = data.products.find(p => p.id === Number(id));
      this.productData.set(product);
    });
  }

}
