import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-sea-scope-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-sea-scope-popup.component.html',
  styleUrl: './image-sea-scope-popup.component.css',
})
export class ImageSeaScopePopupComponent {
  SeaScopeImg = [
    'assets/Images/submarine/seascope1.jpg',
    'assets/Images/submarine/seascope2.jpg',
    'assets/Images/submarine/seascope3.jpg',
    'assets/Images/submarine/seascope4.jpg',
    'assets/Images/submarine/seascope5.jpg',
    'assets/Images/submarine/seascope6.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.SeaScopeImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.SeaScopeImg.length) %
      this.SeaScopeImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
