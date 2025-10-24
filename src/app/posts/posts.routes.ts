import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { PostDetails } from './post-details/post-details';
import { PostCreate } from './post-create/post-create';

export const routes: Routes = [
  {
    path: 'create',
    component: PostCreate,
  },
  {
    path: '',
    component: Home,
    pathMatch: 'full',
  },
  {
    path: ':id',
    component: PostDetails,
    pathMatch: 'full',
  },
];
