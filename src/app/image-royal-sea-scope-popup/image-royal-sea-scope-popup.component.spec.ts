import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageRoyalSeaScopePopupComponent } from './image-royal-sea-scope-popup.component';

describe('ImageRoyalSeaScopePopupComponent', () => {
  let component: ImageRoyalSeaScopePopupComponent;
  let fixture: ComponentFixture<ImageRoyalSeaScopePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageRoyalSeaScopePopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageRoyalSeaScopePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
