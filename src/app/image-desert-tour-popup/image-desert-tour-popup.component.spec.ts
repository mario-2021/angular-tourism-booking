import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageDesertTourPopupComponent } from './image-desert-tour-popup.component';

describe('ImageDesertTourPopupComponent', () => {
  let component: ImageDesertTourPopupComponent;
  let fixture: ComponentFixture<ImageDesertTourPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageDesertTourPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageDesertTourPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
