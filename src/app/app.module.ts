import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Tambahan wajib untuk Login [(ngModel)]
import { HttpClientModule } from '@angular/common/http'; // Tambahan wajib untuk API Service

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './admin/login/login.component';
import { LayoutComponent } from './admin/layout/layout.component';
import { CartComponent } from './admin/cart/cart.component';
import { CategoryComponent } from './admin/category/category.component';
import { OrderComponent } from './admin/order/order.component';
import { ProductsComponent } from './admin/products/products.component';
import { CustomerComponent } from './admin/customer/customer.component';
import { LandingComponent } from './website/landing/landing.component';
import { CategoryProductsComponent } from './website/category-products/category-products.component';
import { CustomerCartComponent } from './website/customer-cart/customer-cart.component';
import { CheckoutComponent } from './website/checkout/checkout.component';
import { CustomerOrdersComponent } from './website/customer-orders/customer-orders.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    LayoutComponent,
    CartComponent,
    CategoryComponent,
    OrderComponent,
    ProductsComponent,
    CustomerComponent,
    LandingComponent,
    CategoryProductsComponent,
    CustomerCartComponent,
    CheckoutComponent,
    CustomerOrdersComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule, // <--- Penting: agar form login bisa jalan
    HttpClientModule, // <--- Penting: agar nanti bisa ambil data dari server
    FormsModule
  ],

  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
