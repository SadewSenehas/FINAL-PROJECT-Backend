import { Routes } from '@angular/router';
import { ItemAddComponent } from './pages/item-add/item-add.component';

export const routes: Routes = [
  { path: '', redirectTo: 'items/add', pathMatch: 'full' },
  { path: 'items/add', component: ItemAddComponent },
  { path: '**', redirectTo: 'items/add' }
];
