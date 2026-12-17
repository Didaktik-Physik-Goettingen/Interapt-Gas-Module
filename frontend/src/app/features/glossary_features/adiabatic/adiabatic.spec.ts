import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Adiabatic } from './adiabatic';

describe('Adiabatic', () => {
  let component: Adiabatic;
  let fixture: ComponentFixture<Adiabatic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Adiabatic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Adiabatic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
