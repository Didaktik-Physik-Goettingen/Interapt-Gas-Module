import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClementDesormes } from './clement-desormes';

describe('ClementDesormes', () => {
  let component: ClementDesormes;
  let fixture: ComponentFixture<ClementDesormes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClementDesormes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClementDesormes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
