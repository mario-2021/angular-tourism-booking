import { NgIf, NgFor } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-super-safari-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-super-safari-popup.component.html',
  styleUrl: './image-super-safari-popup.component.css',
})
export class ImageSuperSafariPopupComponent {
  SuperSafariImg = [
    'assets/Images/Safari/Super Safari1.jpg',
    'assets/Images/Safari/Super Safari2.jpg',
    'assets/Images/Safari/Super Safari3.jpg',
    'assets/Images/Safari/Super Safari4.jpg',
    'assets/Images/Safari/Super Safari5.jpg',
    'assets/Images/Safari/Super Safari6.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.SuperSafariImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.SuperSafariImg.length) %
      this.SuperSafariImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
