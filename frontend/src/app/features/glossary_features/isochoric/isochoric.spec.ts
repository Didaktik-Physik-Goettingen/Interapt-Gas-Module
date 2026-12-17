import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Isochoric } from './isochoric';

describe('Isochoric', () => {
  let component: Isochoric;
  let fixture: ComponentFixture<Isochoric>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Isochoric]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Isochoric);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
