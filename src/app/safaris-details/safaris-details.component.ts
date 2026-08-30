import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';

interface SafarisItem {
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
  selector: 'app-safaris-details',
  imports: [
    NgIf,
    NgFor,
    FormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './safaris-details.component.html',
  styleUrl: './safaris-details.component.css',
})
export class SafarisDetailsComponent {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}


  safaris: SafarisItem | null = null;
  selectedImage: string = '';
  selectedImageIndex: number = 0;

  safari: SafarisItem[] = [
    {
      id: 'Quad-Bike',
      title: 'Morning Quad Bike Safari',
      image: 'assets/Images/Safari/Morning Quad Bike.jpg',
      shortDescription:
        'A morning quad bike safari is a popular desert adventure typically. It includes hotel transfers, a safety briefing and test drive, roughly quad biking through sand dunes or mountain trails, and a visit to a Bedouin village for traditional tea and a camel ride.',
      description:
        'Visit a Bedouin village and learn about their nomadic lifestyle and unique culture on this guided, 3-hour tour. Hop on a quad bike and explore the desert. After a brief introduction to the bike and a practice run, travel to the village to visit these Arabic ‘desert dwellers.’ Try a Bedouin tea, smoke from a water pipe, even ride a camel. The quad-bike rental plus a Hurghada hotel pickup and drop-off are included.',
      price: 60,
      quantity: 1,
      date: null,
      duration: '3 hours',
      gallery: [
        'assets/Images/Safari/Morning Quad Bike1.jpg',
        'assets/Images/Safari/Morning Quad Bike2.jpg',
        'assets/Images/Safari/Morning Quad Bike3.jpg',
        'assets/Images/Safari/Morning Quad Bike4.jpg',
        'assets/Images/Safari/Morning Quad Bike5.jpg',
        'assets/Images/Safari/Morning Quad Bike6.jpg',
      ],
    },
    {
      id: 'Jeep-Safari',
      title: 'Jeep Safari 4x4 & Desert Tour',
      image: 'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour.jpg',
      shortDescription:
        'A Jeep Safari 4x4 and Desert Tour is a outdoor adventure. These excursions feature off-road 4x4 driving, quad biking, camel riding, a visit to a local Bedouin village, a traditional barbecue dinner, and stargazing',
      description:
        'Ride a 4x4 into the desert and get a taste of life in a Bedouin village with a 6-hour adventure from Hurghada. Leave the beaten path far behind as you travel 21 miles (35 km) into the Egyptian interior. Ride a camel through the sand, then enjoy an open air barbecue dinner while watching the sun set over the Sahara Desert. Travel back towards the coast as the first stars appear overhead, and finish your evening with return transfer to your Hurghada hotel.',
      price: 40,
      quantity: 1,
      date: null,
      duration: '6 hours',
      gallery: [
        'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour1.jpg',
        'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour2.jpg',
        'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour3.jpg',
        'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour4.jpg',
        'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour5.jpg',
        'assets/Images/Safari/Jeep Safari 4x4 & Desert Tour6.jpg',
      ],
    },
    {
      id: 'Super-Safari',
      title: 'Super Safari with Bedouin Village & Dinner',
      image: 'assets/Images/Safari/Hurgada Safari4.jpg',
      shortDescription:
        'A Super Safari with a Bedouin Village is a action-packed desert excursion.',
      description:
        'A Hurghada Super Safari with a Bedouin Village and Dinner is a 6-to-7-hour afternoon desert adventure. It typically costs between $20 and $40 USD per person, featuring a 4x4 jeep ride, quad biking (ATV), a spider buggy ride, a camel trek, an open-air BBQ dinner, and a live oriental folklore show under the stars.',
      price: 75,
      quantity: 1,
      date: null,
      duration: '6-7 hours',
      gallery: [
        'assets/Images/Safari/Super Safari1.jpg',
        'assets/Images/Safari/Super Safari2.jpg',
        'assets/Images/Safari/Super Safari3.jpg',
        'assets/Images/Safari/Super Safari4.jpg',
        'assets/Images/Safari/Super Safari5.jpg',
        'assets/Images/Safari/Super Safari6.jpg',
      ],
    },
    {
      id: 'Quad-Buggy',
      title: 'Quad Buggy & Stargazing Tour',
      image: 'assets/Images/Safari/Hurgada Safari5.jpg',
      shortDescription:
        'A Quad, Buggy & Stargazing Tour is an action-packed desert excursion. It features an ATV or dune buggy ride across the sand dunes, a camel ride, a traditional Bedouin barbecue dinner, live cultural performances like fire and Tanoura shows.',
      description:
        'Discover the magic of the Egyptian desert with our thrilling safari tours, offering a mix of adventure, culture, and relaxation. Start your journey with a hotel pickup in a comfortable, air-conditioned vehicle, and choose one of the following incredible experiences: Option 1: Morning or Sunset Quad Safari. Ride 40 km on a quad to a traditional Bedouin village. Learn bread baking, enjoy Bedouin tea, and take a serene camel ride before returning to your hotel. Option 2: Desert Safari with BBQ Dinner Experience a 40 km quad ride, camel riding, and Bedouin bread baking. End the evening with a delicious BBQ dinner and mesmerizing oriental shows like Tanura and belly dancing.',
      price: 85,
      quantity: 1,
      date: null,
      duration: '5 hours',
      gallery: [
        'assets/Images/Safari/DesertTour1.jpg',
        'assets/Images/Safari/DesertTour2.jpg',
        'assets/Images/Safari/DesertTour3.jpg',
        'assets/Images/Safari/DesertTour4.jpg',
        'assets/Images/Safari/DesertTour5.jpg',
        'assets/Images/Safari/DesertTour6.jpg',
      ],
    },
  ];

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.safaris = this.safari.find((safari) => safari.id === id) || null;
    if (this.safaris) {
      this.selectedImage = this.safaris.image;
    }
  }

  selectImage(image: string, index: number): void {
    this.selectedImage = image;
    this.selectedImageIndex = index;
  }

  nextImage(): void {
    if (!this.safaris) {
      return;
    }
    this.selectedImageIndex++;
    if (this.selectedImageIndex >= this.safaris.gallery.length) {
      this.selectedImageIndex = 0;
    }
    this.selectedImage = this.safaris.gallery[this.selectedImageIndex];
  }

  previousImage(): void {
    if (!this.safaris) {
      return;
    }
    this.selectedImageIndex--;
    if (this.selectedImageIndex < 0) {
      this.selectedImageIndex = this.safaris.gallery.length - 1;
    }
    this.selectedImage = this.safaris.gallery[this.selectedImageIndex];
  }

  increaseQuantity(): void {
    if (!this.safaris) {
      return;
    }
    this.safaris.quantity++;
  }
  decreaseQuantity(): void {
    if (!this.safaris) {
      return;
    }
    if (this.safaris.quantity > 1) {
      this.safaris.quantity--;
    }
  }

  getTotal(): number {
    if (!this.safaris) {
      return 0;
    }
    return this.safaris.price * this.safaris.quantity;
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

  booksafaris(): void {
    if (!this.safaris) {
      return;
    }
    if (!this.safaris.date) {
      alert('Please select a date');
      return;
    }
    const total = this.getTotal();
    this.router.navigate(['/payment'], {
      state: {
        amount: total,
        date: this.safaris.date,
        type: this.safaris.title,
        image: this.safaris.image,
        quantity: this.safaris.quantity,
        title: this.safaris.title,
        duration: this.safaris.duration,
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/safaris']);
  }
}
