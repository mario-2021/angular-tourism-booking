import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageSindbadPopupComponent } from './image-sindbad-popup.component';

describe('ImageSindbadPopupComponent', () => {
  let component: ImageSindbadPopupComponent;
  let fixture: ComponentFixture<ImageSindbadPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageSindbadPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageSindbadPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
