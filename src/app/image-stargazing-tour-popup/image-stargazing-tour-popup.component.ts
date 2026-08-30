import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-stargazing-tour-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-stargazing-tour-popup.component.html',
  styleUrl: './image-stargazing-tour-popup.component.css',
})
export class ImageStargazingTourPopupComponent {
  StargazingTourImg = [
    'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour1.jpg',
    'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour2.jpg',
    'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour3.jpg',
    'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour4.jpg',
    'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour5.jpg',
    'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour6.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.StargazingTourImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.StargazingTourImg.length) %
      this.StargazingTourImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
