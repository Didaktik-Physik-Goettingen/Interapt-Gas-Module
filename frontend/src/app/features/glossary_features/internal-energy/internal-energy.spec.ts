import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternalEnergy } from './internal-energy';

describe('InternalEnergy', () => {
  let component: InternalEnergy;
  let fixture: ComponentFixture<InternalEnergy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternalEnergy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InternalEnergy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
