import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { LuxorAswanPopupComponent } from '../luxor-aswan-popup/luxor-aswan-popup.component';
import { CairoGizaDayTourPopupComponent } from '../cairo-giza-day-tour-popup/cairo-giza-day-tour-popup.component';
import { Router } from '@angular/router';

interface variousTours {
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
  selector: 'app-various',
  imports: [
    FormsModule,
    NgFor,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './various.component.html',
  styleUrl: './various.component.css',
})
export class VariousComponent {
  constructor(
    private dialog: MatDialog,
    private router: Router,
  ) {}

  variousImg = 'assets/Images/various/various.jpg';

  openVariousDialog(index: number): void {
    switch (index) {
      case 0:
        this.openImageCairoGizaDayTourDialog(
          'assets/Images/various/CairoGizaDayTour.jpg',
        );
        break;

      case 1:
        this.openImageluxorAswanDialog('assets/Images/various/Luxor.jpg');
        break;
    }
  }

  openImageCairoGizaDayTourDialog(imageUrl: string) {
    this.dialog.open(CairoGizaDayTourPopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImageluxorAswanDialog(imageUrl: string) {
    this.dialog.open(LuxorAswanPopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  variousTours: variousTours[] = [
    {
      id: 'Cairo-Pyramids',
      title: 'Cairo Pyramids Tour with Grand Egyptian Museum',
      image: 'assets/Images/various/CairoGizaDayTour.jpg',
      description:
        'Discover the ancient wonders and vibrant culture of Cairo and Giza on an unforgettable 3-day journey. Visit the iconic Pyramids of Giza, the Great Sphinx, and explore the fascinating history of ancient Egypt. Discover Cairo famous landmarks, including the Egyptian Museum and the historic areas of the city. Enjoy authentic Egyptian cuisine and experience the local culture and atmosphere.',
      price: 360,
      quantity: 1,
      date: null,
      duration: '3 days',
    },
    {
      id: 'Luxor-Aswan',
      title: 'Private Guided Nile River Cruise Tour from Luxor to Aswan',
      image: 'assets/Images/various/luxor.jpg',
      description:
        'Explore the ancient wonders of Luxor and Aswan on an unforgettable 4-day Nile Cruise adventure. Including Karnak Temple and the Valley of the Kings. Cruise along the legendary Nile and discover the impressive temples of Edfu and Kom Ombo. Explore Aswan, including the beautiful Philae Temple. Enjoy a perfect combination of ancient history, breathtaking scenery, relaxation, and unforgettable Nile experiences.',
      price: 500,
      quantity: 1,
      date: null,
      duration: '4 days',
    },
  ];

  openVariousDetails(various: variousTours): void {
    this.router.navigate(['/various-details', various.id]);
  }
}
