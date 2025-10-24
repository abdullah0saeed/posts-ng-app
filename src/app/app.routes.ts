import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { Login } from './login/login';
import { Signup } from './signup/signup';

export const routes: Routes = [
  {
    path: 'posts',
    loadChildren: () => import('./posts/posts.routes').then((m) => m.routes),
  },
  {
    path: 'home',
    redirectTo: '/posts',
  },
  {
    path: '',
    redirectTo: '/posts',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'signup',
    component: Signup,
  },
  {
    path: '**',
    component: NotFound,
  },
];
