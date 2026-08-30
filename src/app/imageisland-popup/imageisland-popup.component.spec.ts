import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageislandPopupComponent } from './imageisland-popup.component';

describe('ImageislandPopupComponent', () => {
  let component: ImageislandPopupComponent;
  let fixture: ComponentFixture<ImageislandPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageislandPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageislandPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
