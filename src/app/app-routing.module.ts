import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Pastikan path import ini sesuai dengan lokasi file login Anda
// Jika merah, hapus baris ini lalu ketik ulang "LoginComponent" di bawah agar VS Code auto-import
import { LoginComponent } from './pages/admin/login/login.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
