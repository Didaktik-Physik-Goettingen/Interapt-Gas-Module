import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapacitorEnergy } from './capacitor-energy';

describe('CapacitorEnergy', () => {
  let component: CapacitorEnergy;
  let fixture: ComponentFixture<CapacitorEnergy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CapacitorEnergy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CapacitorEnergy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
