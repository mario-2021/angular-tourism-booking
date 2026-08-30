import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { ImageSindbadPopupComponent } from '../image-sindbad-popup/image-sindbad-popup.component';
import { ImageSeaScopePopupComponent } from '../image-sea-scope-popup/image-sea-scope-popup.component';
import { ImagePanoramaSeaWolfPopupComponent } from '../image-panorama-sea-wolf-popup/image-panorama-sea-wolf-popup.component';
import { ImageRoyalSeaScopePopupComponent } from '../image-royal-sea-scope-popup/image-royal-sea-scope-popup.component';

interface SubmarineItem {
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
  selector: 'app-submarine',
  imports: [
    FormsModule,
    NgFor,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './submarine.component.html',
  styleUrl: './submarine.component.css',
})
export class SubmarineComponent {
  constructor(
    private dialog: MatDialog,
    private router: Router,
  ) {}

  submarineImg = 'assets/Images/submarine/seascope1.jpg';

  openImageSindbadDialog(imageUrl: string) {
    this.dialog.open(ImageSindbadPopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImageSeaScopeDialog(imageUrl: string) {
    this.dialog.open(ImageSeaScopePopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImageRoyalSeaScopeDialog(imageUrl: string) {
    this.dialog.open(ImageRoyalSeaScopePopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  openImagePanoramaSeaWolfDialog(imageUrl: string) {
    this.dialog.open(ImagePanoramaSeaWolfPopupComponent, {
      data: { imageUrl },
      width: '600px',
      panelClass: 'custom-dialog-container',
    });
  }

  opensubmarineDialog(index: number): void {
    switch (index) {
      case 0:
        this.openImageSindbadDialog(
          'assets/Images/submarine/Morning Quad Bike.jpg',
        );
        break;

      case 1:
        this.openImageSeaScopeDialog(
          'assets/Images/submarine/Jeep Safari 4x4 & Desert Tour.jpg',
        );
        break;

      case 2:
        this.openImageRoyalSeaScopeDialog(
          'assets/Images/submarine/Hurgada Safari4.jpg',
        );
        break;

      case 3:
        this.openImagePanoramaSeaWolfDialog(
          'assets/Images/submarine/Hurgada Safari5.jpg',
        );
        break;
    }
  }

  submarines: SubmarineItem[] = [
    {
      id: 'Sindbad-Submarine',
      title: 'Sindbad Submarine',
      image: 'assets/Images/submarine/sindbad.jpg',
      description:
        'The only genuine, full-dive tourist submarine in the Egyptian Red Sea. Dives down to 20 to 25 meters (approx. 65–82 feet) below the surface. Holds about 44 passengers plus two pilots, featuring large viewing windows on both sides. Completely submerges, cruising along the coral reefs for roughly 45–50 minutes of underwater viewing time ',
      price: 15,
      quantity: 1,
      date: null,
      duration: '45–50 minutes',
    },
    {
      id: 'SeaScope-Submarine',
      title: 'SeaScope Submarine',
      image: 'assets/Images/submarine/SeaScope.jpg',
      description:
        'Seascope Submarine in Hurghada is a semi-submarine excursion featuring an air-conditioned underwater glass-walled observation deck 3 to 4 meters below the surface. Around 40 to 60 minutes seated in the submerged panoramic viewing gallery looking at local marine life and reefs. 30 to 40 minutes of swimming/snorkeling near a coastal coral reef.',
      price: 20,
      quantity: 1,
      date: null,
      duration: '2 hours',
    },
    {
      id: 'Royal-Sea-Scope-Submarine',
      title: 'Royal Sea Scope Submarine',
      image: 'assets/Images/submarine/royalseascope1.jpg',
      description:
        'The Royal Sea Scope in Hurghada is a popular 2.5-hour semi-submarine excursion that lets passengers view coral reefs and marine life from an air-conditioned glass observation Large panoramic glass windows give a fish-eye view of colorful fish and coral formations without getting wet. a 30 to 40-minute guided snorkeling break at a nearby reef ',
      price: 25,
      quantity: 1,
      date: null,
      duration: '2.5 hours',
    },
    {
      id: 'Panorama-Sea-Wolf-Submarine',
      title: 'Panorama Sea Wolf submarine',
      image: 'assets/Images/submarine/PanoramaSeaWolf.jpg',
      description:
        'The Panorama Sea Wolf in Hurghada is a popular 3-hour semi-submarine excursion that lets you view Red Sea coral reefs from an air-conditioned underwater observation, followed by an optional guided snorkeling session. Around 45 to 60 minutes inside the glass-windowed hull looking at fish and coral gardens with 30 minutes of guided snorkeling.',
      price: 30,
      quantity: 1,
      date: null,
      duration: '3 hours',
    },
  ];
  openSubmarineDetails(submarine: SubmarineItem): void {
    this.router.navigate(['/submarine-details', submarine.id]);
  }
}
