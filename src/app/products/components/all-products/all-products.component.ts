import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-all-products',
  templateUrl: './all-products.component.html',
  styleUrls: ['./all-products.component.css'],
})
export class AllProductsComponent implements OnInit {
  products: any[] = [];
  categories: any[] = [];

  constructor(private service: ProductsService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.service.getAllProducts().subscribe(
      (data: any) => {
        this.products = data;
        console.log(data);
      },
      (error) => {
        alert(error);
      }
    );
  }
  getCategories() {
    this.service.getAllProducts().subscribe(
      (data: any) => {
        this.categories = data;
        console.log(data);
      },
      (error) => {
        alert(error);
      }
    );
  }
}
