import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ic2025Component } from './ic2025.component';

describe('Ic2025Component', () => {
  let component: Ic2025Component;
  let fixture: ComponentFixture<Ic2025Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Ic2025Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ic2025Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
