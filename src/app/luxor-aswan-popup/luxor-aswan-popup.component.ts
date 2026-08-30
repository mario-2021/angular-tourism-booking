import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-luxor-aswan-popup',
  imports: [NgIf, NgFor],
  templateUrl: './luxor-aswan-popup.component.html',
  styleUrl: './luxor-aswan-popup.component.css',
})
export class LuxorAswanPopupComponent {
  luxorAswanTourImg = [
    'assets/Images/various/luxorAswanTour1.jpg',
    'assets/Images/various/luxorAswanTour2.jpg',
    'assets/Images/various/luxorAswanTour3.jpg',
    'assets/Images/various/luxorAswanTour4.jpg',
    'assets/Images/various/luxorAswanTour5.jpg',
    'assets/Images/various/luxorAswanTour6.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.luxorAswanTourImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.luxorAswanTourImg.length) %
      this.luxorAswanTourImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
