import { Component } from '@angular/core';
import { ProductService } from '../../../service/product/product.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent {

  products$: Observable<any>;
  constructor(private prodycrSrv : ProductService) {
    this.products$ = this.prodycrSrv.getCategory().pipe;
     map((item:any) => {
      return item.data;
  }); 

}

   getAllCategory() {
}
  }
