import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-cairo-giza-day-tour-popup',
  imports: [NgIf, NgFor],
  templateUrl: './cairo-giza-day-tour-popup.component.html',
  styleUrl: './cairo-giza-day-tour-popup.component.css',
})
export class CairoGizaDayTourPopupComponent {
  CairoGizaTourImg = [
    'assets/Images/various/CairoGizaDayTour1.jpg',
    'assets/Images/various/CairoGizaDayTour2.jpg',
    'assets/Images/various/CairoGizaDayTour3.jpg',
    'assets/Images/various/CairoGizaDayTour4.jpg',
    'assets/Images/various/CairoGizaDayTour5.jpg',
    'assets/Images/various/CairoGizaDayTour6.jpg',
  ];

  showPopup = false;
  currentIndex = 0;

  openGallery(index: number) {
    this.currentIndex = index;
    this.showPopup = true;
  }

  closeGallery() {
    this.showPopup = false;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.CairoGizaTourImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.CairoGizaTourImg.length) %
      this.CairoGizaTourImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { dayCruises: string }) {}
}
