import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-popup.component.html',
  styleUrl: './image-popup.component.css',
})
export class ImagePopupComponent {
  dayCruisesImg = [
    'assets/Images/Snorkeling/Snorkeling-Boat.jpg',
    'assets/Images/Snorkeling/Snorkeling-Boat2.jpg',
    'assets/Images/Snorkeling/Snorkeling-Boat3.jpg',
    'assets/Images/Snorkeling/Snorkeling-Boat4.jpg',
    'assets/Images/Snorkeling/hurghadaActivity.jpg',
    'assets/Images/Snorkeling/hurghadaActivity2.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.dayCruisesImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.dayCruisesImg.length) %
      this.dayCruisesImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { dayCruises: string }) {}
}
