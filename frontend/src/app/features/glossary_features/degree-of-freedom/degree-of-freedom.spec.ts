import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DegreeOfFreedom } from './degree-of-freedom';

describe('DegreeOfFreedom', () => {
  let component: DegreeOfFreedom;
  let fixture: ComponentFixture<DegreeOfFreedom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DegreeOfFreedom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DegreeOfFreedom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
