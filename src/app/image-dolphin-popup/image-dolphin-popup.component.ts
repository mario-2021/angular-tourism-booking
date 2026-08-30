import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-dolphin-popup',
  imports: [
    NgIf,
    NgFor
  ],
  templateUrl: './image-dolphin-popup.component.html',
  styleUrl: './image-dolphin-popup.component.css'
})
export class ImageDolphinPopupComponent {

  dolphinImg = [
    'assets/Images/Dolphin/Hurgada Dolphin1.jpg',
    'assets/Images/Dolphin/Hurgada Dolphin3.jpg',
    'assets/Images/Dolphin/Hurgada Dolphin4.jpg',
    'assets/Images/Dolphin/hurghadaSea6.jpg',
    'assets/Images/Dolphin/hurghadaSea8.jpg',
    'assets/Images/Dolphin/hurghadaSea9.jpg'
  ]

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
    this.currentIndex = (this.currentIndex + 1) % this.dolphinImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.dolphinImg.length) % this.dolphinImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: {islands: string,}) {}

}
