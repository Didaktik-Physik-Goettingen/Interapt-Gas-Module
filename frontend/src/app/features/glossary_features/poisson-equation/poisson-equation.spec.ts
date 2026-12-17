import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoissonEquation } from './poisson-equation';

describe('PoissonEquation', () => {
  let component: PoissonEquation;
  let fixture: ComponentFixture<PoissonEquation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoissonEquation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoissonEquation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
