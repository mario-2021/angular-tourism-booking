import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageDolphinPopupComponent } from './image-dolphin-popup.component';

describe('ImageDolphinPopupComponent', () => {
  let component: ImageDolphinPopupComponent;
  let fixture: ComponentFixture<ImageDolphinPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageDolphinPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageDolphinPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
