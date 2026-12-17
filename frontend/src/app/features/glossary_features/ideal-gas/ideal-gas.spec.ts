import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdealGas } from './ideal-gas';

describe('IdealGas', () => {
  let component: IdealGas;
  let fixture: ComponentFixture<IdealGas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdealGas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IdealGas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
