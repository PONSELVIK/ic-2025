import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ic2025ExamInstructionComponent } from './ic2025-exam-instruction.component';

describe('Ic2025ExamInstructionComponent', () => {
  let component: Ic2025ExamInstructionComponent;
  let fixture: ComponentFixture<Ic2025ExamInstructionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Ic2025ExamInstructionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ic2025ExamInstructionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
