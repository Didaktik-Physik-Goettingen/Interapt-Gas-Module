import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Isothermal } from './isothermal';

describe('Isothermal', () => {
  let component: Isothermal;
  let fixture: ComponentFixture<Isothermal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Isothermal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Isothermal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
