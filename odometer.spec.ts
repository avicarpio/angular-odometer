import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Odometer } from './odometer';

describe('Odometer', () => {
  let component: Odometer;
  let fixture: ComponentFixture<Odometer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Odometer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Odometer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
