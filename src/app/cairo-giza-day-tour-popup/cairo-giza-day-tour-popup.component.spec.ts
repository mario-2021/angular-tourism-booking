import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CairoGizaDayTourPopupComponent } from './cairo-giza-day-tour-popup.component';

describe('CairoGizaDayTourPopupComponent', () => {
  let component: CairoGizaDayTourPopupComponent;
  let fixture: ComponentFixture<CairoGizaDayTourPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CairoGizaDayTourPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CairoGizaDayTourPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
