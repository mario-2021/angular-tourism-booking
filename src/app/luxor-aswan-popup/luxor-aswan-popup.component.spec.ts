import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuxorAswanPopupComponent } from './luxor-aswan-popup.component';

describe('LuxorAswanPopupComponent', () => {
  let component: LuxorAswanPopupComponent;
  let fixture: ComponentFixture<LuxorAswanPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuxorAswanPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LuxorAswanPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
