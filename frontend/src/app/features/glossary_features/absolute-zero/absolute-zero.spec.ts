import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbsoluteZero } from './absolute-zero';

describe('AbsoluteZero', () => {
  let component: AbsoluteZero;
  let fixture: ComponentFixture<AbsoluteZero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbsoluteZero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbsoluteZero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
