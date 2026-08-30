import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageSeaScopePopupComponent } from './image-sea-scope-popup.component';

describe('ImageSeaScopePopupComponent', () => {
  let component: ImageSeaScopePopupComponent;
  let fixture: ComponentFixture<ImageSeaScopePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageSeaScopePopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageSeaScopePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
