import { AfterViewInit, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import Typed from 'typed.js';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    const typed = new Typed('.typed-role', {
      strings: [
        'Full-Stack Developer',
        'Digital Marketing Expert',
        'Amazon PPC Specialist'
      ],
      typeSpeed: 60,
      backSpeed: 40,
      loop: true,
      backDelay: 1500
    });
  }
}