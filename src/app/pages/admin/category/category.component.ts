import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ProductService } from '../../../service/product/product.service';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',
})
export class CategoryComponent {
  products$: Observable<any>;
  constructor(private prodycrSrv: ProductService) {
    this.products$ = this.prodycrSrv.getCategory();
  }
  getAllCategory() {}
}
