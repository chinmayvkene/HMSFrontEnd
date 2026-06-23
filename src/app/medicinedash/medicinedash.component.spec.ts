import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicinedashComponent } from './medicinedash.component';

describe('MedicinedashComponent', () => {
  let component: MedicinedashComponent;
  let fixture: ComponentFixture<MedicinedashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MedicinedashComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicinedashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
