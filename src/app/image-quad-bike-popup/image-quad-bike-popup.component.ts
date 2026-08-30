import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-quad-bike-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-quad-bike-popup.component.html',
  styleUrl: './image-quad-bike-popup.component.css',
})
export class ImageQuadBikePopupComponent {
  QuadBikeImg = [
    'assets/Images/Safari/Morning Quad Bike1.jpg',
    'assets/Images/Safari/Morning Quad Bike2.jpg',
    'assets/Images/Safari/Morning Quad Bike3.jpg',
    'assets/Images/Safari/Morning Quad Bike4.jpg',
    'assets/Images/Safari/Morning Quad Bike5.jpg',
    'assets/Images/Safari/Morning Quad Bike6.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.QuadBikeImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.QuadBikeImg.length) %
      this.QuadBikeImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
