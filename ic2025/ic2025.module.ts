import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Ic2025RoutingModule } from './ic2025-routing.module';
import { Ic2025Component } from './ic2025.component';
import { Ic2025HeroComponent } from './pages/ic2025-hero/ic2025-hero.component';
import { PlanCoreModule } from '../plan-core/plan-core.module';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { Ic2025DescriptionComponent } from './pages/ic2025-description/ic2025-description.component';
import { Ic2025ExamInstructionComponent } from './pages/ic2025-exam-instruction/ic2025-exam-instruction.component';
import { MatDialogModule } from '@angular/material/dialog';


@NgModule({
  declarations: [
    Ic2025Component,
    Ic2025HeroComponent,
    Ic2025DescriptionComponent,
    Ic2025ExamInstructionComponent,
  ],
  imports: [
    CommonModule,
    PlanCoreModule,
    MatDialogModule,
    RouterModule,
    FormsModule,
    Ic2025RoutingModule,
    CarouselModule,

  ]
})
export class Ic2025Module { }
