import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmountOfSubstance } from './amount-of-substance';

describe('AmountOfSubstance', () => {
  let component: AmountOfSubstance;
  let fixture: ComponentFixture<AmountOfSubstance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AmountOfSubstance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmountOfSubstance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
