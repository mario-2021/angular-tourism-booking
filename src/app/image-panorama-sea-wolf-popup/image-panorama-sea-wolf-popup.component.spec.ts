import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagePanoramaSeaWolfPopupComponent } from './image-panorama-sea-wolf-popup.component';

describe('ImagePanoramaSeaWolfPopupComponent', () => {
  let component: ImagePanoramaSeaWolfPopupComponent;
  let fixture: ComponentFixture<ImagePanoramaSeaWolfPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagePanoramaSeaWolfPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagePanoramaSeaWolfPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
