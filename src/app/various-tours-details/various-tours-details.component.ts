import { NgIf, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';

interface VariousItem {
  id: string;
  title: string;
  image: string;
  description: string;
  shortDescription: string;
  price: number;
  quantity: number;
  date: Date | null;
  duration: string;
  gallery: string[];
}

@Component({
  selector: 'app-various-tours-details',
  imports: [
    NgIf,
    NgFor,
    FormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './various-tours-details.component.html',
  styleUrl: './various-tours-details.component.css',
})
export class VariousToursDetailsComponent {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  variousItem: VariousItem | null = null;

  variousTours: VariousItem[] = [
    {
      id: 'Cairo-Pyramids',
      title: 'Cairo Pyramids Tour with Grand Egyptian Museum',
      image: 'assets/Images/various/CairoGizaDayTour.jpg',
      shortDescription:
        'Explore the iconic Pyramids of Giza, the Great Sphinx and the wonders of Cairo.',
      description:
        'The Cairo Small Group Tour from Hurghada is the perfect choice for travelers who want to explore Egypt’s capital in comfort and away from large crowds. With a maximum of only 8 guests, this Cairo Small Group Tour offers a more personal experience, better interaction with your guide, and more time at each historical landmark. Best Tours Hurghada designed this Cairo Small Group Tour for guests who seek quality, organization, and unforgettable memories in one of the oldest cities in the world.',
      price: 360,
      quantity: 1,
      date: null,
      duration: '12 Hours',
      gallery: [
        'assets/Images/various/CairoGizaDayTour1.jpg',
        'assets/Images/various/CairoGizaDayTour2.jpg',
        'assets/Images/various/CairoGizaDayTour3.jpg',
        'assets/Images/various/CairoGizaDayTour4.jpg',
        'assets/Images/various/CairoGizaDayTour5.jpg',
        'assets/Images/various/CairoGizaDayTour6.jpg',
      ],
    },
    {
      id: 'Luxor-Aswan',
      title: 'Private Guided Nile River Cruise Tour from Luxor to Aswan',
      image: 'assets/Images/various/luxor.jpg',
      shortDescription:
        'Explore Luxor and Aswan and enjoy an unforgettable journey along the Nile River.',
      description:
        'Luxor and Aswan, on the Nile River, contain some of ancient Egypt is greatest treasures. To visit these historic places comfortably, and easily, savvy travelers consider this inclusive, multi-day cruise down the Nile River. Enjoy several stops along the way, and hop off the ship to see ancient tombs, temples, and monuments. Enjoy the included room, onboard meals, and transfers in each of the cities. With so much provided, you can forget about extra costs, and just enjoy your trip.',
      price: 900,
      quantity: 1,
      date: null,
      duration: '5 days',
      gallery: [
        'assets/Images/various/luxorAswanTour1.jpg',
        'assets/Images/various/luxorAswanTour2.jpg',
        'assets/Images/various/luxorAswanTour3.jpg',
        'assets/Images/various/luxorAswanTour4.jpg',
        'assets/Images/various/luxorAswanTour5.jpg',
        'assets/Images/various/luxorAswanTour6.jpg',
      ],
    },
  ];

  selectedImage: string = '';
  selectedImageIndex: number = 0;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.variousItem = this.variousTours.find((tour) => tour.id === id) || null;
    if (this.variousItem) {
      this.selectedImage = this.variousItem.image;
    }
  }

  selectImage(image: string, index: number): void {
    this.selectedImage = image;
    this.selectedImageIndex = index;
  }

  nextImage(): void {
    if (!this.variousItem) {
      return;
    }
    if (this.variousItem.gallery.length === 0) {
      return;
    }
    this.selectedImageIndex++;
    if (this.selectedImageIndex >= this.variousItem.gallery.length) {
      this.selectedImageIndex = 0;
    }
    this.selectedImage = this.variousItem.gallery[this.selectedImageIndex];
  }

  previousImage(): void {
    if (!this.variousItem) {
      return;
    }
    if (this.variousItem.gallery.length === 0) {
      return;
    }
    this.selectedImageIndex--;
    if (this.selectedImageIndex < 0) {
      this.selectedImageIndex = this.variousItem.gallery.length - 1;
    }
    this.selectedImage = this.variousItem.gallery[this.selectedImageIndex];
  }

  increaseQuantity(): void {
    if (!this.variousItem) {
      return;
    }
    this.variousItem.quantity++;
  }

  decreaseQuantity(): void {
    if (!this.variousItem) {
      return;
    }
    if (this.variousItem.quantity > 1) {
      this.variousItem.quantity--;
    }
  }

  getTotal(): number {
    if (!this.variousItem) {
      return 0;
    }
    return this.variousItem.price * this.variousItem.quantity;
  }

  disableDates = (d: Date | null): boolean => {
    const date = d || new Date();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) {
      return false;
    }
    const day = date.getDay();
    return day !== 0 && day !== 6;
  };

  bookVarious(): void {
    if (!this.variousItem) {
      return;
    }
    if (!this.variousItem.date) {
      alert('Please select a date');
      return;
    }

    const total = this.getTotal();

    this.router.navigate(['/payment'], {
      state: {
        amount: total,
        date: this.variousItem.date,
        type: this.variousItem.title,
        image: this.variousItem.image,
        quantity: this.variousItem.quantity,
        title: this.variousItem.title,
        duration: this.variousItem.duration,
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/various']);
  }
}
