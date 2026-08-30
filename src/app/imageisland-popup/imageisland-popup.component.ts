import { NgFor, NgIf } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-imageisland-popup',
  imports: [
    NgIf,
    NgFor
  ],
  templateUrl: './imageisland-popup.component.html',
  styleUrl: './imageisland-popup.component.css'
})
export class ImageislandPopupComponent {

  islandImg = [
    'assets/Images/Islands/99.jpg',
    'assets/Images/Islands/island.jpg',
    'assets/Images/Islands/hula hula 4.jpg',
    'assets/Images/Islands/Giftun.jpg',
    'assets/Images/Islands/island2.jpg',
    'assets/Images/Islands/island3.jpg',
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
    this.currentIndex = (this.currentIndex + 1) % this.islandImg.length;
  }

  prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.islandImg.length) % this.islandImg.length;
  }



  constructor(@Inject(MAT_DIALOG_DATA) public data: {islands: string,}) {}

}
