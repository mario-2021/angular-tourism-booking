import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagedivingPopupComponent } from './imagediving-popup.component';

describe('ImagedivingPopupComponent', () => {
  let component: ImagedivingPopupComponent;
  let fixture: ComponentFixture<ImagedivingPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagedivingPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagedivingPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
