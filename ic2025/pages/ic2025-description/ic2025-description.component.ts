import { AfterViewInit, Component } from '@angular/core';
import { AnimationService } from '../../../plan-core/service/animation/scroll-animate.directive';

@Component({
  selector: 'app-ic2025-description',
  templateUrl: './ic2025-description.component.html',
  styleUrls: ['./ic2025-description.component.scss']
})
export class Ic2025DescriptionComponent implements AfterViewInit {
  constructor(private anim: AnimationService) { }

  ngAfterViewInit(): void {
    this.anim.animateTrophyPrestige('.trophy-img');
  }

}
