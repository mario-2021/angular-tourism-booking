import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-payment',
  imports: [FormsModule, CommonModule, DatePipe],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css',
})
export class PaymentComponent {
  title: string = '';
  amount: number = 0;
  date: string = '';
  type: string = '';
  image: string = '';
  quantity: number = 0;
  duration: string = '';
  cardNumber = '';
  expiryDate = '';
  cvv = '';
  cardholderName = '';
  billingAddress = '';
  childrenAllowed: boolean = true;

  constructor(private Router: Router) {
    const nav = this.Router.getCurrentNavigation();
    const state = nav?.extras?.state;
    this.title = state?.['title'] ?? '';
    this.amount = state?.['amount'] ?? 0;
    this.date = state?.['date'] ?? '';
    this.type = state?.['type'] ?? '';
    this.image = state?.['image'] ?? '';
    this.quantity = state?.['quantity'] ?? 0;
    this.duration = state?.['duration'] ?? '';
    this.setChildrenAvailability();
  }

  formatCardNumber(event: Event): void {
    const input = event.target as HTMLInputElement;

    let value = input.value.replace(/\D/g, '');

    value = value.substring(0, 16);

    this.cardNumber = value.match(/.{1,4}/g)?.join(' ') ?? '';
  }

  formatExpiry(event: Event): void {
    const input = event.target as HTMLInputElement;

    let value = input.value.replace(/\D/g, '');

    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }

    this.expiryDate = value.substring(0, 5);
  }

  payNow(): void {
    if (
      !this.cardholderName ||
      !this.cardNumber ||
      !this.expiryDate ||
      !this.cvv
    ) {
      alert('Please complete all payment information.');
      return;
    }

    console.log('Payment:', {
      cardholderName: this.cardholderName,
      cardNumber: this.cardNumber,
      expiryDate: this.expiryDate,
      cvv: this.cvv,
      total: this.amount,
    });

    // هنا بعد ذلك تربط بوابة الدفع
  }

  trips = [
    {
      title: 'Morning Quad Bike Safari',
      childrenAllowed: false,
    },
    {
      title: 'Jeep Safari 4x4 & Desert Tour',
      childrenAllowed: true,
    },
    {
      title: 'Super Safari with Bedouin Village & Dinner',
      childrenAllowed: false,
    },
    {
      title: 'Quad, Buggy & Stargazing Tour',
      childrenAllowed: false,
    },
    {
      title: 'Cairo Pyramids Tour with Grand Egyptian Museum',
      childrenAllowed: true,
    },
    {
      title: 'Private Guided Nile River Cruise Tour from Luxor to Aswan',
      childrenAllowed: true,
    },
    {
      title: 'Day Cruise',
      childrenAllowed: true,
    },
    {
      title: 'Giftun Island',
      childrenAllowed: true,
    },
    {
      title: 'Intro Diving',
      childrenAllowed: false,
    },
    {
      title: 'Dolphin House',
      childrenAllowed: true,
    },
    {
      title: 'Day Cruise',
      childrenAllowed: true,
    },
    {
      title: 'Day Cruise',
      childrenAllowed: true,
    },
  ];
  setChildrenAvailability(): void {
    const trip = this.trips.find((item) => item.title === this.title);
    this.childrenAllowed = trip?.childrenAllowed ?? true;
  }
}
