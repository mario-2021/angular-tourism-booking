import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-royal-sea-scope-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-royal-sea-scope-popup.component.html',
  styleUrl: './image-royal-sea-scope-popup.component.css',
})
export class ImageRoyalSeaScopePopupComponent {
  RoyalSeaScopeImg = [
    'assets/Images/submarine/royalseascope1.jpg',
    'assets/Images/submarine/royalseascope2.jpg',
    'assets/Images/submarine/royalseascope3.jpg',
    'assets/Images/submarine/royalseascope4.jpg',
    'assets/Images/submarine/royalseascope5.jpg',
    'assets/Images/submarine/royalseascope6.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.RoyalSeaScopeImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.RoyalSeaScopeImg.length) %
      this.RoyalSeaScopeImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
