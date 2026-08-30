import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-panorama-sea-wolf-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-panorama-sea-wolf-popup.component.html',
  styleUrl: './image-panorama-sea-wolf-popup.component.css',
})
export class ImagePanoramaSeaWolfPopupComponent {
  PanoramaSeaWolfImg = [
    'assets/Images/submarine/PanoramaSeaWolf1.jpg',
    'assets/Images/submarine/PanoramaSeaWolf2.jpg',
    'assets/Images/submarine/PanoramaSeaWolf3.jpg',
    'assets/Images/submarine/PanoramaSeaWolf4.jpg',
    'assets/Images/submarine/PanoramaSeaWolf5.jpg',
    'assets/Images/submarine/PanoramaSeaWolf6.jpg',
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
    this.currentIndex =
      (this.currentIndex + 1) % this.PanoramaSeaWolfImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.PanoramaSeaWolfImg.length) %
      this.PanoramaSeaWolfImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
