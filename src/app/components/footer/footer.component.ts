import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socialLinks = [
    { name: 'GitHub', icon: 'github', url: 'https://github.com/azizkateb' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/elkateb-mohammed-aziz-023006363/' },
    { name: 'Twitter', icon: 'twitter', url: '#' },
    { name: 'Codepen', icon: 'codepen', url: '#' }
  ];

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}