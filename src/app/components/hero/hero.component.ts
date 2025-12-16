import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID, ElementRef, ViewChild } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit, AfterViewInit {
  heroTexts = [
    'Angular Developer',
    'UI/UX Designer',
    'Frontend Expert',
    'Web Animator'
  ];
  currentText = 0;
  
  // Counter values that will animate
  projectsCount = 0;
  yearsCount = 0;
  satisfactionCount = 0;
  
  // Target values
  private readonly projectsTarget = 50;
  private readonly yearsTarget = 3;
  private readonly satisfactionTarget = 100;
  
  private isBrowser: boolean;
  private animationInitialized = false;
  private statsAnimated = false;
  
  // Replace codeSnippet with image configuration
  heroImage = {
    src: 'me.jpg',
    alt: 'Aziz - Angular Developer',
    width: 550,
    height: 550
  };
  
  @ViewChild('heroPhoto', { static: false }) heroPhotoRef!: ElementRef<HTMLImageElement>;

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      // No need for TextPlugin anymore since we're using GSAP differently
    }
  }

  ngAfterViewInit() {
    if (this.isBrowser) {
      // Start text rotation immediately
      this.animateTextRotation();
      
      // Initialize hero animations after a short delay
      setTimeout(() => {
        this.initHeroAnimations();
      }, 100);
    }
  }

  onPhotoLoad() {
    // Photo has loaded, ensure animations run
    if (!this.animationInitialized) {
      setTimeout(() => {
        this.initHeroAnimations();
      }, 100);
    }
  }

  onPhotoError() {
    console.warn('Hero photo failed to load. Using fallback or placeholder.');
  }

  initHeroAnimations() {
    if (!this.isBrowser || typeof document === 'undefined') return;
    
    // Don't reinitialize animations
    if (this.animationInitialized) return;
    
    try {
      // Hero text animations
      const heroTitle = document.querySelector('.hero-title');
      const heroSubtitle = document.querySelector('.hero-subtitle');
      const floatingElement = document.querySelector('.floating-element');
      const heroStats = document.querySelector('.hero-stats');
      
      // Get the photo element safely
      const photoElement = this.heroPhotoRef?.nativeElement || 
                           document.querySelector<HTMLImageElement>('.hero-photo');

      // Title animation
      if (heroTitle) {
        gsap.from(heroTitle, {
          duration: 1.5,
          y: 100,
          opacity: 0,
          ease: 'power4.out'
        });
      }

      // Subtitle animation
      if (heroSubtitle) {
        gsap.from(heroSubtitle, {
          duration: 1.5,
          y: 50,
          opacity: 0,
          delay: 0.5,
          ease: 'power4.out'
        });
      }

      // Photo animation - only if photo element exists
      if (photoElement) {
        const isImageLoaded = photoElement.complete && photoElement.naturalHeight > 0;
        
        if (isImageLoaded) {
          this.animatePhoto(photoElement);
        } else {
          photoElement.onload = () => {
            this.animatePhoto(photoElement);
          };
        }
      }

      // Floating animation for the photo container
      if (floatingElement) {
        gsap.to(floatingElement, {
          y: 20,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }

      // Animate the background shapes
      this.animateBackgroundShapes();

      // Start counting animations after a delay
      setTimeout(() => {
        this.animateStats();
      }, 1500); // Start after 1.5 seconds for better sequencing

      // Set up Intersection Observer to trigger stats animation when in view
      if (heroStats && 'IntersectionObserver' in window) {
        this.setupStatsObserver(heroStats);
      }

      this.animationInitialized = true;

    } catch (error) {
      console.error('Hero animation error:', error);
    }
  }

  private setupStatsObserver(element: Element) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.statsAnimated) {
          this.animateStats();
          observer.unobserve(element);
        }
      });
    }, {
      threshold: 0.5, // Trigger when 50% of element is visible
      rootMargin: '0px 0px -50px 0px' // Trigger a bit earlier
    });

    observer.observe(element);
  }

  private animatePhoto(photoElement: HTMLImageElement) {
    if (!this.isBrowser) return;
    
    // Reset initial state
    gsap.set(photoElement, { 
      opacity: 0, 
      scale: 0.8,
      rotation: -5 
    });
    
    // Animate in
    gsap.to(photoElement, {
      duration: 1.5,
      opacity: 1,
      scale: 1,
      rotation: 0,
      delay: 0.7,
      ease: 'back.out(1.7)'
    });
  }

  private animateBackgroundShapes() {
    if (!this.isBrowser || typeof document === 'undefined') return;
    
    const shapes = document.querySelectorAll('.shape');
    if (shapes.length > 0) {
      gsap.from(shapes, {
        duration: 2,
        scale: 0,
        opacity: 0,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        delay: 0.3
      });
    }
  }

  // Smooth counting animation for stats
  private animateStats() {
    if (this.statsAnimated) return;
    
    // Animate projects count (0 → 50)
    gsap.to(this, {
      duration: 3, // 3 seconds for smooth animation
      projectsCount: this.projectsTarget,
      ease: 'power2.out', // Smooth easing for slow finish
      onUpdate: () => {
        this.projectsCount = Math.round(this.projectsCount);
      }
    });

    // Animate years count (0 → 3)
    gsap.to(this, {
      duration: 2.5,
      yearsCount: this.yearsTarget,
      delay: 0.3, // Staggered start
      ease: 'power2.out',
      onUpdate: () => {
        this.yearsCount = Math.round(this.yearsCount);
      }
    });

    // Animate satisfaction count (0 → 100)
    gsap.to(this, {
      duration: 3.5,
      satisfactionCount: this.satisfactionTarget,
      delay: 0.6, // Staggered start
      ease: 'power2.out',
      onUpdate: () => {
        this.satisfactionCount = Math.round(this.satisfactionCount);
      },
      onComplete: () => {
        this.statsAnimated = true;
      }
    });
  }

  animateTextRotation() {
    if (!this.isBrowser || typeof document === 'undefined') return;

    try {
      const textElement = document.querySelector('.rotating-text');
      if (!textElement) return;

      // Initial text setup
      textElement.textContent = this.heroTexts[this.currentText];

      const updateText = () => {
        // Fade out
        gsap.to(textElement, {
          duration: 0.5,
          opacity: 0,
          y: -20,
          ease: 'power2.in',
          onComplete: () => {
            this.currentText = (this.currentText + 1) % this.heroTexts.length;
            textElement.textContent = this.heroTexts[this.currentText];
            
            // Fade in with new text
            gsap.to(textElement, {
              duration: 0.5,
              opacity: 1,
              y: 0,
              ease: 'power2.out'
            });
          }
        });
      };

      // Change text every 3 seconds
      if (typeof setInterval !== 'undefined') {
        setInterval(updateText, 3000);
      }
    } catch (error) {
      console.error('Text rotation error:', error);
    }
  }

  scrollToSection(sectionId: string) {
    if (!this.isBrowser || typeof document === 'undefined') return;
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
}