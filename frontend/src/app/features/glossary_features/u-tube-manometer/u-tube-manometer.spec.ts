import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UTubeManometer } from './u-tube-manometer';

describe('UTubeManometer', () => {
  let component: UTubeManometer;
  let fixture: ComponentFixture<UTubeManometer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UTubeManometer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UTubeManometer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
