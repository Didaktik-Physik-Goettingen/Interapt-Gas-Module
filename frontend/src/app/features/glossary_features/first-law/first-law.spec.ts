import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstLaw } from './first-law';

describe('FirstLaw', () => {
  let component: FirstLaw;
  let fixture: ComponentFixture<FirstLaw>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FirstLaw]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FirstLaw);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
