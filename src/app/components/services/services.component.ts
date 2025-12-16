import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit, AfterViewInit {
  services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Full-stack development with Angular, TypeScript, and modern frameworks',
      features: ['Angular', 'TypeScript', 'Node.js', 'REST APIs']
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Creating intuitive and beautiful user interfaces',
      features: ['Figma', 'Prototyping', 'User Research', 'Design Systems']
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Mobile-first approach for all screen sizes',
      features: ['CSS Grid', 'Flexbox', 'Media Queries', 'Mobile Optimization']
    },
    {
      icon: '⚡',
      title: 'Performance',
      description: 'Optimizing for speed and efficiency',
      features: ['Lazy Loading', 'Code Splitting', 'Optimization', 'Caching']
    },
    {
      icon: '🔧',
      title: 'Maintenance',
      description: 'Ongoing support and updates',
      features: ['Bug Fixes', 'Updates', 'Security', 'Monitoring']
    },
    {
      icon: '🚀',
      title: 'Deployment',
      description: 'CI/CD and cloud deployment',
      features: ['AWS', 'Docker', 'CI/CD', 'Automation']
    }
  ];
  
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngAfterViewInit() {
    if (this.isBrowser) {
      setTimeout(() => {
        this.initServicesAnimations();
      }, 100);
    }
  }

  initServicesAnimations() {
    if (!this.isBrowser || typeof document === 'undefined') return;

    try {
      // Use querySelectorAll directly instead of gsap.utils.toArray
      const serviceCards = document.querySelectorAll('.service-card');
      if (serviceCards.length > 0) {
        serviceCards.forEach((card: any, i: number) => {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'top 20%',
              toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'back.out(1.7)'
          });
        });
      }
    } catch (error) {
      console.error('Services animation error:', error);
    }
  }
}