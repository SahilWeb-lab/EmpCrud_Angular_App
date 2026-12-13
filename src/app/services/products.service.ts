import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductResponse } from './product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  apiUrl = 'https://dummyjson.com/products';
  constructor(private http : HttpClient) { }

  getProducts() {
    return this.http.get<ProductResponse>(this.apiUrl);
  }

}
