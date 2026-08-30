import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageSuperSafariPopupComponent } from './image-super-safari-popup.component';

describe('ImageSuperSafariPopupComponent', () => {
  let component: ImageSuperSafariPopupComponent;
  let fixture: ComponentFixture<ImageSuperSafariPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageSuperSafariPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageSuperSafariPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
