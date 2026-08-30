import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';

interface CruiseItem {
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
  selector: 'app-cruise-details',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    FormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './cruise-details.component.html',
  styleUrl: './cruise-details.component.css',
})
export class CruiseDetailsComponent implements OnInit {
  cruise: CruiseItem | null = null;

  selectedImage: string = '';

  selectedImageIndex: number = 0;

  cruises: CruiseItem[] = [
    {
      id: 'day-cruise',
      title: 'Day Cruise',
      image: 'assets/Images/Snorkeling/Snorkeling-Boat2.jpg',
      shortDescription:
        'Enjoy a full day of adventure in the stunning Red Sea with snorkeling, island visits and lunch onboard.',
      description:
        'Discover the only tour in Hurghada that lets you explore two of the Red Sea’s most famous islands in one unforgettable day – Hula Hula Island (formerly Paradise Island) and the iconic Orange Bay Island. Your journey begins on the serene sandy shores of Hula Hula Island, where you can relax on pristine beaches, swim in crystal-clear waters, or go snorkeling among vibrant coral reefs. Next, sail to Orange Island, famous for its powder-soft white sand and turquoise sea, offering the perfect spot for sunbathing and photograph.',
      price: 60,
      quantity: 1,
      date: null,
      duration: '6 - 8 hours',
      gallery: [
        'assets/Images/Snorkeling/Snorkeling-Boat.jpg',
        'assets/Images/Snorkeling/Snorkeling-Boat2.jpg',
        'assets/Images/Snorkeling/Snorkeling-Boat3.jpg',
        'assets/Images/Snorkeling/Snorkeling-Boat4.jpg',
        'assets/Images/Snorkeling/hurghadaActivity.jpg',
        'assets/Images/Snorkeling/hurghadaActivity2.jpg',
      ],
    },
    {
      id: 'Giftun-island',
      title: 'Giftun Island',
      image: 'assets/Images/Islands/99.jpg',
      shortDescription:
        'Discover the crystal-clear waters, white sandy beaches and beautiful coral reefs of Giftun Island.',
      description:
        'Discover the beauty of Giftun Island with the help of this speedboat cruise to Orange Bay. Your adventure begins with convenient hotel pickup and a transfer to the marina. Board your speedboat and set off, making two snorkeling stops in the waters of the Giftun Islands. Afterward, enjoy a scenic cruise to the island itself. Plus, you can take advantage of the ability to choose your departure time.',
      price: 85,
      quantity: 1,
      date: null,
      duration: '5 - 7 hours',
      gallery: [
        'assets/Images/Islands/99.jpg',
        'assets/Images/Islands/island.jpg',
        'assets/Images/Islands/hula hula 4.jpg',
        'assets/Images/Islands/Giftun.jpg',
        'assets/Images/Islands/island2.jpg',
        'assets/Images/Islands/island3.jpg',
      ],
    },
    {
      id: 'intro-diving',
      title: 'Intro Diving',
      image: 'assets/Images/Diving/hurghadaDiving4.jpg',
      shortDescription:
        'Discover scuba diving in Hurghada with a professional instructor and explore the amazing Red Sea underwater world.',
      description:
        'The Red Sea is famous for its crystal‑clear waters, vibrant coral reefs, and incredible marine life — a paradise for both beginners and certified divers. With hotel transfers included, travelers don’t have to worry about logistics. Everything is taken care of from pickup to drop‑off. Certified dive instructors lead the way, ensuring safety and confidence while pointing out hidden underwater treasures. Guests explore different reefs, each offering unique marine life encounters — doubling the adventure in a single trip. Between dives, travelers enjoy a freshly prepared lunch, sunbathe on deck, and soak in the stunning Red Sea views. All diving equipment is provided, making it easy for first‑timers and hassle‑free for experienced divers.',
      price: 50,
      quantity: 1,
      date: null,
      duration: '5 - 6 hours',
      gallery: [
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
      ],
    },
    {
      id: 'dolphin-house',
      title: 'Dolphin House',
      image: 'assets/Images/Dolphin/hurghadaSea9.jpg',
      shortDescription:
        'Enjoy snorkeling and an unforgettable Red Sea experience around the famous Dolphin House reef.',
      description:
        'Swim with wild dolphins in their natural Red Sea habitat on this small-group VIP boat tour from Hurghada, designed for a more personal, comfortable, and less crowded experience. Snorkel at carefully selected coral reef sites with full equipment provided, guided by a professional and eco-conscious crew focused on safety and marine life respect. The chance to encounter dolphins in the wild adds a magical, once-in-a-lifetime touch to your day. Enjoy a freshly prepared onboard lunch, unlimited soft drinks, and relaxing time on the sun deck between stops. With seamless round-trip hotel transfers and attentive crew service, this experience combines adventure, comfort, and the natural beauty of the Red Sea in one unforgettable journey. This experience perfectly combines adventure, relaxation, and natural beauty, making it ideal for families, couples, and solo travelers visiting Hurghada.',
      price: 85,
      quantity: 1,
      date: null,
      duration: '8 hours',
      gallery: [
        'assets/Images/Dolphin/Hurgada Dolphin1.jpg',
        'assets/Images/Dolphin/Hurgada Dolphin3.jpg',
        'assets/Images/Dolphin/Hurgada Dolphin4.jpg',
        'assets/Images/Dolphin/hurghadaSea6.jpg',
        'assets/Images/Dolphin/hurghadaSea8.jpg',
        'assets/Images/Dolphin/hurghadaSea9.jpg',
      ],
    },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.cruise = this.cruises.find((cruise) => cruise.id === id) || null;
    if (this.cruise) {
      this.selectedImage = this.cruise.image;
    }
  }

  selectImage(image: string, index: number): void {
    this.selectedImage = image;
    this.selectedImageIndex = index;
  }

  nextImage(): void {
    if (!this.cruise) {
      return;
    }
    this.selectedImageIndex++;
    if (this.selectedImageIndex >= this.cruise.gallery.length) {
      this.selectedImageIndex = 0;
    }
    this.selectedImage = this.cruise.gallery[this.selectedImageIndex];
  }

  previousImage(): void {
    if (!this.cruise) {
      return;
    }
    this.selectedImageIndex--;
    if (this.selectedImageIndex < 0) {
      this.selectedImageIndex = this.cruise.gallery.length - 1;
    }
    this.selectedImage = this.cruise.gallery[this.selectedImageIndex];
  }

  increaseQuantity(): void {
    if (!this.cruise) {
      return;
    }
    this.cruise.quantity++;
  }
  decreaseQuantity(): void {
    if (!this.cruise) {
      return;
    }
    if (this.cruise.quantity > 1) {
      this.cruise.quantity--;
    }
  }

  getTotal(): number {
    if (!this.cruise) {
      return 0;
    }
    return this.cruise.price * this.cruise.quantity;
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

  bookCruise(): void {
    if (!this.cruise) {
      return;
    }
    if (!this.cruise.date) {
      alert('Please select a date');
      return;
    }
    const total = this.getTotal();
    this.router.navigate(['/payment'], {
      state: {
        amount: total,
        date: this.cruise.date,
        type: this.cruise.title,
        image: this.cruise.image,
        quantity: this.cruise.quantity,
        title: this.cruise.title,
        duration: this.cruise.duration,
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/cruises']);
  }
}
