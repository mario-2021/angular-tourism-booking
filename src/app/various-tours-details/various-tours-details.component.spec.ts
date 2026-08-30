import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VariousToursDetailsComponent } from './various-tours-details.component';

describe('VariousToursDetailsComponent', () => {
  let component: VariousToursDetailsComponent;
  let fixture: ComponentFixture<VariousToursDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VariousToursDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VariousToursDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
