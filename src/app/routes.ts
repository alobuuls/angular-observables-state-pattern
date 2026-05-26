import { Routes } from '@angular/router';
import { PageOneComponent } from './pages/page-one/page-one.component';
import { PageTwoComponent } from './pages/page-two/page-two.component';
import { PageThreeComponent } from './pages/page-three/page-three.component';

export const routes: Routes = [
  {
    path: 'page-one',
    component: PageOneComponent
  },

  {
    path: 'page-two',
    component: PageTwoComponent
  },

  {
    path: 'page-three',
    component: PageThreeComponent
  },

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'page-one'
  },

  {
    path: '**',
    redirectTo: 'page-one'
  }
]
