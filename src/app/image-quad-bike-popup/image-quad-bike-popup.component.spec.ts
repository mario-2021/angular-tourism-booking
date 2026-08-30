import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageQuadBikePopupComponent } from './image-quad-bike-popup.component';

describe('ImageQuadBikePopupComponent', () => {
  let component: ImageQuadBikePopupComponent;
  let fixture: ComponentFixture<ImageQuadBikePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageQuadBikePopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageQuadBikePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
