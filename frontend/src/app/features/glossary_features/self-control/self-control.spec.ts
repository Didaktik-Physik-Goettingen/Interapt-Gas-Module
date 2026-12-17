import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelfControl } from './self-control';

describe('SelfControl', () => {
  let component: SelfControl;
  let fixture: ComponentFixture<SelfControl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelfControl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelfControl);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
