import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdiabaticExponent } from './adiabatic-exponent';

describe('AdiabaticExponent', () => {
  let component: AdiabaticExponent;
  let fixture: ComponentFixture<AdiabaticExponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdiabaticExponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdiabaticExponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
