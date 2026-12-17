import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EffectiveMass } from './effective-mass';

describe('EffectiveMass', () => {
  let component: EffectiveMass;
  let fixture: ComponentFixture<EffectiveMass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EffectiveMass]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EffectiveMass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
