import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GasThermometer } from './gas-thermometer';

describe('GasThermometer', () => {
  let component: GasThermometer;
  let fixture: ComponentFixture<GasThermometer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GasThermometer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GasThermometer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
