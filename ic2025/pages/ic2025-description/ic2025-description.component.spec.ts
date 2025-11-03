import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ic2025DescriptionComponent } from './ic2025-description.component';

describe('Ic2025DescriptionComponent', () => {
  let component: Ic2025DescriptionComponent;
  let fixture: ComponentFixture<Ic2025DescriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Ic2025DescriptionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ic2025DescriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
