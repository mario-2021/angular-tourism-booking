import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageStargazingTourPopupComponent } from './image-stargazing-tour-popup.component';

describe('ImageStargazingTourPopupComponent', () => {
  let component: ImageStargazingTourPopupComponent;
  let fixture: ComponentFixture<ImageStargazingTourPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageStargazingTourPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageStargazingTourPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
