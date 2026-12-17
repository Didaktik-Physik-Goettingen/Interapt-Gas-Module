import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Equipartition } from './equipartition';

describe('Equipartition', () => {
  let component: Equipartition;
  let fixture: ComponentFixture<Equipartition>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Equipartition]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Equipartition);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
