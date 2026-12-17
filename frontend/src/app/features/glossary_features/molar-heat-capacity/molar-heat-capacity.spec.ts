import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MolarHeatCapacity } from './molar-heat-capacity';

describe('MolarHeatCapacity', () => {
  let component: MolarHeatCapacity;
  let fixture: ComponentFixture<MolarHeatCapacity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MolarHeatCapacity]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MolarHeatCapacity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
