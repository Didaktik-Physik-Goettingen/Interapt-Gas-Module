import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeightedMean } from './weighted-mean';

describe('WeightedMean', () => {
  let component: WeightedMean;
  let fixture: ComponentFixture<WeightedMean>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeightedMean]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeightedMean);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
