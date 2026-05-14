import { Routes } from '@angular/router';
import { LoanApplication } from './pages/loan-application/loan-application';
import { ApplicationList } from './pages/application-list/application-list';
import { Home } from './pages/home/home';

export const routes: Routes = [
      {
      path: '',
      component: Home
  },
    {
      path: 'newApplication',
      component: LoanApplication
    },
    {
      path: 'applicationList',
      component: ApplicationList
    },
];
