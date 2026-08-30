import { Component } from '@angular/core';
import { ImagePopupComponent } from '../image-popup/image-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { NgFor } from '@angular/common';
import { ImageislandPopupComponent } from '../imageisland-popup/imageisland-popup.component';
import { ImagedivingPopupComponent } from '../imagediving-popup/imagediving-popup.component';
import { ImageDolphinPopupComponent } from '../image-dolphin-popup/image-dolphin-popup.component';
import { Router } from '@angular/router';

interface CruiseItem {
  id: string;
  title: string;
  image: string;
  description: string;
  price: number;
  quantity: number;
  date: Date | null;
  duration: string;
}

@Component({
  selector: 'app-cruises',
  imports: [
    FormsModule,
    NgFor,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './cruises.component.html',
  styleUrl: './cruises.component.css',
})
export class CruisesComponent {
  constructor(
    private dialog: MatDialog,
    private router: Router,
  ) {}

  cruiseImg = 'assets/Images/Snorkeling/Snorkeling-Boat3.jpg';

  openCruiseDialog(index: number): void {
    switch (index) {
      case 0:
        this.openImageCruisesDialog(
          'assets/Images/Safari/Morning Quad Bike.jpg',
        );
        break;

      case 1:
        this.openImageislandDialog(
          'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour.jpg',
        );
        break;

      case 2:
        this.openImagedivingDialog('assets/Images/Safari/Hurgada Safari4.jpg');
        break;

      case 3:
        this.openImageDolphinDialog('assets/Images/Safari/Hurgada Safari5.jpg');
        break;
    }
  }

  openImageCruisesDialog(imageUrl: string) {
    this.dialog.open(ImagePopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImageislandDialog(imageUrl: string) {
    this.dialog.open(ImageislandPopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImagedivingDialog(imageUrl: string) {
    this.dialog.open(ImagedivingPopupComponent, {
      data: { imageUrl },
      width: '1200px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImageDolphinDialog(imageUrl: string) {
    this.dialog.open(ImageDolphinPopupComponent, {
      data: { imageUrl },
      width: '1200px',
      panelClass: 'custom-dialog-container',
    });
  }

  cruises: CruiseItem[] = [
    {
      id: 'day-cruise',
      title: 'Day Cruise',
      image: 'assets/Images/Snorkeling/Snorkeling-Boat2.jpg',
      description:
        'A day cruise in Hurghada typically costs $60 per person, lasting 6 to 8 hours. These popular Red Sea excursions generally include hotel transfers, Snorkeling gear (mask, fins, and life jackets), 2 guided snorkeling stops at vibrant coral reefs, visits to scenic islands like Orange Bay, Hula Hula, or Giftun Island, and an onboard buffet lunch. ',
      price: 60,
      quantity: 1,
      date: null,
      duration: '6-8 hours',
    },
    {
      id: 'Giftun-island',
      title: 'Giftun Island',
      image: 'assets/Images/Islands/99.jpg',
      description:
        'Giftun Island is a protected marine national park in the Red Sea, located about a 45-minute to 1-hour boat ride from Hurghada. Famous for crystal-clear turquoise waters, white sand beaches, and rich coral reefs, it features popular spots like Orange Bay, Mahmya, and Paradise Beach for snorkeling, swimming, and day trips',
      price: 85,
      quantity: 1,
      date: null,
      duration: '5-7 hours',
    },
    {
      id: 'intro-diving',
      title: 'Intro Diving',
      image: 'assets/Images/Diving/hurghadaDiving4.jpg',
      description:
        'Introductory diving in Hurghada (often called a "Try Dive" or Discover Scuba Diving) is a full-day boat excursion for complete beginners. The trip typically costs €50, includes two 20-minute guided dives up to 7–12 meters deep with a PADI/SSI instructor, and provides hotel transfers, equipment rental, and lunch on board.',
      price: 50,
      quantity: 1,
      date: null,
      duration: '5-6 hours',
    },
    {
      id: 'dolphin-house',
      title: 'Dolphin House',
      image: 'assets/Images/Dolphin/hurghadaSea9.jpg',
      description:
        'a famous horseshoe-shaped coral reef in the Red Sea. Located about 45 to 90 minutes by boat from the coast, it is a natural habitat where pods of wild spinner and bottlenose dolphins rest. The area is renowned for snorkeling and diving, offering encounters with dolphins, vibrant coral reefs, and diverse marine life.',
      price: 85,
      quantity: 1,
      date: null,
      duration: '5 hours',
    },
  ];

  openCruiseDetails(cruise: CruiseItem): void {
    this.router.navigate(['/cruise-details', cruise.id]);
  }
}
