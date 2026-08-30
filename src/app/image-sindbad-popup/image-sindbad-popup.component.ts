import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-image-sindbad-popup',
  imports: [NgIf, NgFor],
  templateUrl: './image-sindbad-popup.component.html',
  styleUrl: './image-sindbad-popup.component.css',
})
export class ImageSindbadPopupComponent {
  SindbadImg = [
    'assets/Images/submarine/sindbad1.jpg',
    'assets/Images/submarine/sindbad2.jpg',
    'assets/Images/submarine/sindbad3.jpg',
    'assets/Images/submarine/sindbad4.jpg',
    'assets/Images/submarine/sindbad5.jpg',
    'assets/Images/submarine/sindbad6.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.SindbadImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.SindbadImg.length) % this.SindbadImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: { imageUrl: string }) {}
}
