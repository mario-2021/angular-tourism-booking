import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';

interface SubmarineItem {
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
  selector: 'app-submarine-details',
  imports: [
    NgIf,
    NgFor,
    FormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
  ],
  templateUrl: './submarine-details.component.html',
  styleUrl: './submarine-details.component.css',
})
export class SubmarineDetailsComponent {
  submarine: SubmarineItem | null = null;
  selectedImage: string = '';
  selectedImageIndex: number = 0;

  submarines: SubmarineItem[] = [
    {
      id: 'Sindbad-Submarine',
      title: 'Sindbad Submarine',
      image: 'assets/Images/submarine/sindbad.jpg',
      shortDescription:
        'Discover the wonders of the Red Sea aboard the Sindbad Submarine in Hurghada. Enjoy a unique underwater adventure and see colorful coral reefs, tropical fish, and fascinating marine life without getting wet.',
      description:
        'Embark on a once-in-a-lifetime adventure with Sindbad Submarines, the only real submarines in Africa. Out of only 14 recreational submarines worldwide, two are here in Hurghada, Egypt, ready to take you on an unforgettable journey 25 meters below the sea. Explore 500 meters of stunning coral reef and meet the fascinating marine inhabitants of the Red Sea. Relax in the air-conditioned comfort and safety of our submarine, equipped with 44 passenger seats, two pilots seats, and spacious round viewing windows for passengers to admire the breathtaking views. Discover the beauty of the underwater world without getting wet and create memories that will last a lifetime. We make your experience effortless, with point-to-point transfer from your hotel to our terminal, including land-sea transportation, all while providing an exceptional level of service. Book now and experience a truly unique adventure in the Red Sea with Sindbad Submarines.',
      price: 15,
      quantity: 1,
      date: null,
      duration: '45–50 minutes',
      gallery: [
        'assets/Images/submarine/sindbad1.jpg',
        'assets/Images/submarine/sindbad2.jpg',
        'assets/Images/submarine/sindbad3.jpg',
        'assets/Images/submarine/sindbad4.jpg',
        'assets/Images/submarine/sindbad5.jpg',
        'assets/Images/submarine/sindbad6.jpg',
      ],
    },
    {
      id: 'SeaScope-Submarine',
      title: 'SeaScope Submarine',
      image: 'assets/Images/submarine/SeaScope.jpg',
      shortDescription:
        'Seascope Submarine in Hurghada is a semi-submarine excursion featuring an air-conditioned underwater glass-walled observation and 40 minutes of swimming/snorkeling near a coastal coral reef.',
      description:
        'Do you dream of an incredible immersion into the underwater realm, where every corner is adorned with breathtaking scenery and sea creatures await you? Then our excursion in Hurghada is just for you! Embark on an exciting journey aboard a comfortable submarine and dive into the captivating world of the Red Sea, where vibrant corals and picturesque marine life await you. Afterward, you will have the chance to explore this marine wonder on your own, all at a very attractive price! Do not miss the opportunity to book your excursion with us and discover this unique underwater adventure!',
      price: 20,
      quantity: 1,
      date: null,
      duration: '3 hours',
      gallery: [
        'assets/Images/submarine/seascope1.jpg',
        'assets/Images/submarine/seascope2.jpg',
        'assets/Images/submarine/seascope3.jpg',
        'assets/Images/submarine/seascope4.jpg',
        'assets/Images/submarine/seascope5.jpg',
        'assets/Images/submarine/seascope6.jpg',
      ],
    },
    {
      id: 'Royal-Sea-Scope-Submarine',
      title: 'Royal Sea Scope Submarine',
      image: 'assets/Images/submarine/royalseascope1.jpg',
      shortDescription:
        'The Royal Sea Scope in Hurghada is a popular  large semi-submarine excursion that lets passengers view coral reefs and marine life from an air-conditioned glass observation Large panoramic glass windows give a fish-eye view of colorful fish and coral formations without getting wet.',
      description:
        'Royal Sea Scope Hurghada: Explore the Red Sea Wonders! Experience the magic of the Red Sea without getting wet! Our semi-submarine offers breathtaking underwater views of vibrant coral reefs, exotic fish, and fascinating marine life. Perfect for all ages, our comfortable vessel features a spacious, air-conditioned observation deck with panoramic windows. Highlights: Family-friendly adventure See colorful fish & coral reefs Expert commentary Amazing photo opportunities Create unforgettable memories',
      price: 25,
      quantity: 1,
      date: null,
      duration: '2.5 hours',
      gallery: [
        'assets/Images/submarine/royalseascope1.jpg',
        'assets/Images/submarine/royalseascope2.jpg',
        'assets/Images/submarine/royalseascope3.jpg',
        'assets/Images/submarine/royalseascope4.jpg',
        'assets/Images/submarine/royalseascope5.jpg',
        'assets/Images/submarine/royalseascope6.jpg',
      ],
    },
    {
      id: 'Panorama-Sea-Wolf-Submarine',
      title: 'Panorama Sea Wolf submarine',
      image: 'assets/Images/submarine/PanoramaSeaWolf.jpg',
      shortDescription:
        'The Panorama Sea Wolf in Hurghada is a popular semi-submarine excursion that lets you view Red Sea coral reefs from an air-conditioned underwater observation, followed by an optional guided snorkeling session. looking at fish and coral gardens with snorkeling.',
      description:
        'The Panorama Sea Wolf in Hurghada, Egypt, is a popular 3-hour semi-submarine and snorkeling excursion. It takes guests 3 to 4 meters below the Red Sea surface for a 60 minutes looking through massive panoramic windows at coral gardens and marine life, often accompanied by a safety or live diver show, through large panoramic windows to view coral reefs without getting wet,   Approximately  45 minutes of guided snorkeling with provided gear and life jackets.',
      price: 30,
      quantity: 1,
      date: null,
      duration: '3 hours',
      gallery: [
        'assets/Images/submarine/PanoramaSeaWolf1.jpg',
        'assets/Images/submarine/PanoramaSeaWolf2.jpg',
        'assets/Images/submarine/PanoramaSeaWolf3.jpg',
        'assets/Images/submarine/PanoramaSeaWolf4.jpg',
        'assets/Images/submarine/PanoramaSeaWolf5.jpg',
        'assets/Images/submarine/PanoramaSeaWolf6.jpg',
      ],
    },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.submarine =
      this.submarines.find((submarine) => submarine.id === id) || null;
    if (this.submarine) {
      this.selectedImage = this.submarine.image;
    }
  }

  selectImage(image: string, index: number): void {
    this.selectedImage = image;
    this.selectedImageIndex = index;
  }

  nextImage(): void {
    if (!this.submarine) {
      return;
    }
    this.selectedImageIndex++;
    if (this.selectedImageIndex >= this.submarine.gallery.length) {
      this.selectedImageIndex = 0;
    }
    this.selectedImage = this.submarine.gallery[this.selectedImageIndex];
  }

  previousImage(): void {
    if (!this.submarine) {
      return;
    }
    this.selectedImageIndex--;
    if (this.selectedImageIndex < 0) {
      this.selectedImageIndex = this.submarine.gallery.length - 1;
    }
    this.selectedImage = this.submarine.gallery[this.selectedImageIndex];
  }

  increaseQuantity(): void {
    if (!this.submarine) {
      return;
    }
    this.submarine.quantity++;
  }
  decreaseQuantity(): void {
    if (!this.submarine) {
      return;
    }
    if (this.submarine.quantity > 1) {
      this.submarine.quantity--;
    }
  }

  getTotal(): number {
    if (!this.submarine) {
      return 0;
    }
    return this.submarine.price * this.submarine.quantity;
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

  booksubmarine(): void {
    if (!this.submarine) {
      return;
    }
    if (!this.submarine.date) {
      alert('Please select a date');
      return;
    }
    const total = this.getTotal();
    this.router.navigate(['/payment'], {
      state: {
        amount: total,
        date: this.submarine.date,
        type: this.submarine.title,
        image: this.submarine.image,
        quantity: this.submarine.quantity,
        title: this.submarine.title,
        duration: this.submarine.duration,
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/Submarine']);
  }
}
