import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Constant } from '../../constants';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getCategory() {
    return this.http.get(
      Constant.API_END_POINT + Constant.METHOD.GET_ALL_CATERORY
    );
  }
  getProducts() {
    return this.http.get(
      Constant.API_END_POINT + Constant.METHOD.GET_ALL_PRODUCTS
    );
  }
  saveProduct(obj: any) {
    return this.http.post(
      Constant.API_END_POINT + Constant.METHOD.CREATE_PRODUCT,
      obj
    );
  }
  updateProduct(obj: any) {
    return this.http.put(
      Constant.API_END_POINT + Constant.METHOD.UPDATE_PRODUCT,
      obj
    );
  }
  deleteProduct(id: any) {
    return this.http.get(
      Constant.API_END_POINT + Constant.METHOD.DELETE_PRODUCT + '/' + id
    );
  }
}
