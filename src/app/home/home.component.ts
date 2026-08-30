import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHandPointRight } from '@fortawesome/free-solid-svg-icons';
import { faSignInAlt } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, FontAwesomeModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  imageUrl = 'assets/Images/hurghada/hurghada1.jpg';
  imageUrlOne = 'assets/Images/hurghada/hurghada11.jpg';
  imageUrlTwo = 'assets/Images/hurghada/hurghada9.jpg';
  imageUrlThree = 'assets/Images/hurghada/hurghada2.jpg';
  imageUrlFour = 'assets/Images/hurghada/hurghada3.jpg';
  imageUrlFive = 'assets/Images/hurghada/hurghada4.jpg';
  imageUrlSix = 'assets/Images/hurghada/hurghada10.jpg';
  imageUrlSeven = 'assets/Images/hurghada/hurghada6.jpg';
  imageUrlEight = 'assets/Images/hurghada/hurghada7.jpg';
  imageUrlCruises = 'assets/Images/hurghada/hurghada8.jpg';
  imageUrlSafaris = 'assets/Images/Safari/Hurgada Safari4.jpg';
  imageUrlSubmarine = 'assets/Images/submarine/seascope2.jpg';
  imageUrlVarious = 'assets/Images/various/various1.jpg';
  faHandPointRight = faHandPointRight;
  faSignInAlt = faSignInAlt;
}
