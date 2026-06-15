import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentdashComponent } from './appointmentdash.component';

describe('AppointmentdashComponent', () => {
  let component: AppointmentdashComponent;
  let fixture: ComponentFixture<AppointmentdashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AppointmentdashComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppointmentdashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
