import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-desert-tour-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-desert-tour-popup.component.html',
  styleUrl: './image-desert-tour-popup.component.css',
})
export class ImageDesertTourPopupComponent {
  DesertTourImg = [
    'assets/Images/Safari/DesertTour1.jpg',
    'assets/Images/Safari/DesertTour2.jpg',
    'assets/Images/Safari/DesertTour3.jpg',
    'assets/Images/Safari/DesertTour4.jpg',
    'assets/Images/Safari/DesertTour5.jpg',
    'assets/Images/Safari/DesertTour6.jpg',
  ];

  showPopup = false;
  currentIndex = 0;
  QuadBikeImg: any;

  openGallery(index: number) {
    this.currentIndex = index;
    this.showPopup = true;
  }

  closeGallery() {
    this.showPopup = false;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.DesertTourImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.DesertTourImg.length) %
      this.DesertTourImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
