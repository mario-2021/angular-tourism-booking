import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';
import { ImageQuadBikePopupComponent } from '../image-quad-bike-popup/image-quad-bike-popup.component';
import { ImageDesertTourPopupComponent } from '../image-desert-tour-popup/image-desert-tour-popup.component';
import { ImageSuperSafariPopupComponent } from '../image-super-safari-popup/image-super-safari-popup.component';
import { ImageStargazingTourPopupComponent } from '../image-stargazing-tour-popup/image-stargazing-tour-popup.component';

interface SafarisItem {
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
  selector: 'app-safaris',
  imports: [
    FormsModule,
    NgFor,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './safaris.component.html',
  styleUrl: './safaris.component.css',
})
export class SafarisComponent {
  constructor(
    private dialog: MatDialog,
    private router: Router,
  ) {}

  safarisImg = 'assets/Images/Safari/hurghada Safari.jpg';

  openSafariDialog(index: number): void {
    switch (index) {
      case 0:
        this.openImageQuadBikeDialog(
          'assets/Images/Safari/Morning Quad Bike.jpg',
        );
        break;

      case 1:
        this.openImageStargazingTourDialog(
          'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour.jpg',
        );
        break;

      case 2:
        this.openImageSuperSafariDialog(
          'assets/Images/Safari/Hurgada Safari4.jpg',
        );
        break;

      case 3:
        this.openImageDesertTourDialog(
          'assets/Images/Safari/Hurgada Safari5.jpg',
        );
        break;
    }
  }

  openImageQuadBikeDialog(imageUrl: string) {
    this.dialog.open(ImageQuadBikePopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImageStargazingTourDialog(imageUrl: string) {
    this.dialog.open(ImageStargazingTourPopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImageSuperSafariDialog(imageUrl: string) {
    this.dialog.open(ImageSuperSafariPopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImageDesertTourDialog(imageUrl: string) {
    this.dialog.open(ImageDesertTourPopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  safaris: SafarisItem[] = [
    {
      id: 'Quad-Bike',
      title: 'Morning Quad Bike Safari',
      image: 'assets/Images/Safari/Morning Quad Bike.jpg',
      description:
        'A morning quad bike safari is a popular 3-hour desert adventure typically starting around 8:00 AM to 9:00 AM. It includes hotel transfers, a safety briefing and test drive, roughly 30 to 50 kilometers of quad biking through sand dunes or mountain trails, and a visit to a Bedouin village for traditional tea and a camel ride.',
      price: 60,
      quantity: 1,
      date: null,
      duration: '3 hours',
    },
    {
      id: 'Jeep-Safari',
      title: 'Jeep Safari 4x4 & Desert Tour',
      image: 'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour.jpg',
      description:
        'A Jeep Safari 4x4 and Desert Tour is a 5 to 7-hour outdoor adventure. Transfer from your hotel in a 4x4 Toyota Land Cruiser or Jeep. It typically costs between $40 USD per person. These excursions feature off-road 4x4 driving, quad biking, camel riding, a visit to a local Bedouin village, a traditional barbecue dinner, and stargazing',
      price: 40,
      quantity: 1,
      date: null,
      duration: '6 hours',
    },
    {
      id: 'Super-Safari',
      title: 'Super Safari with Bedouin Village & Dinner',
      image: 'assets/Images/Safari/Hurgada Safari4.jpg',
      description:
        'A Super Safari with a Bedouin Village and Dinner is a 6-to-7-hour action-packed desert excursion. It typically features round-trip hotel transfers by a 4x4 Jeep, a 30-to-45-minute quad bike or dune buggy ride, a camel ride, a guided cultural tour of a traditional Bedouin village, a BBQ dinner, and an oriental evening show. ',
      price: 75,
      quantity: 1,
      date: null,
      duration: '6-7 hours',
    },
    {
      id: 'Quad-Buggy',
      title: 'Quad Buggy & Stargazing Tour',
      image: 'assets/Images/Safari/Hurgada Safari5.jpg',
      description:
        'A Quad, Buggy & Stargazing Tour is an action-packed desert excursion. A 1- to 2-hour ride across the sandy plains and mountain terrain. It features an ATV or dune buggy ride across the sand dunes, a camel ride, a traditional Bedouin barbecue dinner, live cultural performances like fire and Tanoura shows, and a guided night sky telescope viewing session.',
      price: 85,
      quantity: 1,
      date: null,
      duration: '5 hours',
    },
  ];
  openSafariDetails(safari: SafarisItem): void {
    this.router.navigate(['/safaris-details', safari.id]);
  }
}
