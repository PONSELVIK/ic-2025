import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ic2025HeroComponent } from './ic2025-hero.component';

describe('Ic2025HeroComponent', () => {
  let component: Ic2025HeroComponent;
  let fixture: ComponentFixture<Ic2025HeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Ic2025HeroComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ic2025HeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
