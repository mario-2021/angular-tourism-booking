import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';


@Component({
  selector: 'app-imagediving-popup',
  imports: [
    NgIf,
    NgFor
  ],
  templateUrl: './imagediving-popup.component.html',
  styleUrl: './imagediving-popup.component.css'
})
export class ImagedivingPopupComponent {

  divingImg = [
    'assets/Images/Diving/hurghadaDiving4.jpg',
    'assets/Images/Diving/hurghada5.jpg',
    'assets/Images/Diving/hurghadaDiving.jpg',
    'assets/Images/Diving/hurghadaDiving2.jpg',
    'assets/Images/Diving/hurghadaDiving3.jpg',
    'assets/Images/Diving/hurghadaDiving5.jpg',
    'assets/Images/Diving/hurghadaDiving6.jpg',
    'assets/Images/Diving/hurghadaDiving7.jpg',
    'assets/Images/Diving/hurghadaDiving8.jpg',
    'assets/Images/Diving/hurghadaSea.jpg',
    'assets/Images/Diving/hurghadaSea4.jpg',
    'assets/Images/Diving/hurghadaSea5.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.divingImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.divingImg.length) % this.divingImg.length;
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: {diving: string,}) {}

}
