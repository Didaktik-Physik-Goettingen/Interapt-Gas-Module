import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquationOfState } from './equation-of-state';

describe('EquationOfState', () => {
  let component: EquationOfState;
  let fixture: ComponentFixture<EquationOfState>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquationOfState]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquationOfState);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
