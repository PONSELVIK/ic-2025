import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Ic2025Component } from './ic2025.component';

const routes: Routes = [{ path: '', component: Ic2025Component }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Ic2025RoutingModule { }
