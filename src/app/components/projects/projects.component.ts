
import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit, AfterViewInit {
  @ViewChildren('projectCard') projectCards!: QueryList<ElementRef>;
  getProjectCount(category: string): number {
  if (category === 'All') return this.projects.length;
  if (category === 'Featured') return this.projects.filter(p => p.featured).length;
  if (category === 'Real-time') return this.projects.filter(p => p.realtime).length;
  if (category === 'Full Stack') return this.projects.filter(p => p.fullstack).length;
  return this.projects.filter(project => 
    project.tags.some(tag => tag.toLowerCase().includes(category.toLowerCase()))
  ).length;
}
  
  projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured online store with Angular, featuring cart, checkout, and admin dashboard with real-time inventory management.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Angular', 'TypeScript', 'NgRx', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com/azizkateb/Market',
    live: 'https://azizkateb.github.io/Market/#/',
    year: '2025',
    featured: true
  },
  {
    title: 'Real-time Dashboard',
    description: 'Advanced data visualization dashboard with WebSocket integration, interactive charts, and real-time analytics.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Angular', 'Chart.js', 'WebSockets', 'D3.js', 'RxJS', 'Express'],
    github: '#',
    live: '#',
    year: '2024',
    featured: false,
    realtime : true,
  },
  {
    title: 'Portfolio Builder v1.0',
    description: 'Static Portfolio Builder with Angular, basic scroll animations, and static pages with routing.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Angular', 'GSAP', 'Drag & Drop', 'SCSS', 'Firebase', 'PWA'],
    github: 'https://github.com/azizkateb/portfolio',
    live: 'https://azizkateb.github.io/portfolio/',
    year: '2025',
    featured: true
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task management platform with real-time updates, team features, and productivity analytics.',
    image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Angular', 'Firebase', 'RxJS', 'PWA', 'Jest', 'Cypress'],
    github: '#',
    live: '#',
    year: '2023',
    featured: false,
    fullstack: true,
  },
  {
    title: 'AI Content Generator',
    description: 'AI-powered content generation platform with GPT-4 integration, templates, and collaboration tools.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Angular', 'OpenAI', 'NestJS', 'PostgreSQL', 'Redis', 'Docker'],
    github: '#',
    live: '#',
    year: '2024',
    featured: true
  },
  {
    title: 'Health & Fitness Tracker',
    description: 'Comprehensive fitness tracking app with workout plans, nutrition logging, and progress analytics.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Angular', 'Ionic', 'GraphQL', 'MongoDB', 'AWS', 'JWT'],
    github: '#',
    live: '#',
    year: '2024',
    featured: false
  }
];

  categories = ['All', 'Angular', 'Full Stack', 'PWA', 'Real-time', 'Featured'];
  selectedCategory = 'All';
  filteredProjects = [...this.projects];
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
        this.initProjectsAnimation();
        this.initScrollAnimations();
      }, 100);
    }
  }

  initProjectsAnimation() {
    if (!this.isBrowser) return;

    try {
      // Animate each project card with GSAP
      this.projectCards.forEach((card, index) => {
        const el = card.nativeElement;
        
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 30%',
            toggleActions: 'play none none reverse',
            once: true
          },
          y: 80,
          opacity: 0,
          scale: 0.95,
          duration: 1,
          delay: index * 0.15,
          ease: 'power3.out',
          rotationX: 5
        });

        // Hover animations
        el.addEventListener('mouseenter', () => {
          gsap.to(el, {
            duration: 0.4,
            y: -15,
            scale: 1.02,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            ease: 'power2.out'
          });
        });

        el.addEventListener('mouseleave', () => {
          gsap.to(el, {
            duration: 0.4,
            y: 0,
            scale: 1,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            ease: 'power2.out'
          });
        });
      });

    } catch (error) {
      console.error('Projects animation error:', error);
    }
  }

  initScrollAnimations() {
    if (!this.isBrowser) return;

    // Section title animation
    gsap.from('.section-title, .section-subtitle, .section-description', {
      scrollTrigger: {
        trigger: '.section-header',
        start: 'top 80%',
        end: 'top 50%',
        toggleActions: 'play none none reverse'
      },
      y: 40,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power3.out'
    });

    // Floating circles animation
    gsap.to('.bg-circle-1', {
      scrollTrigger: {
        trigger: '.projects-section',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
      },
      x: 100,
      y: 50,
      duration: 2
    });

    gsap.to('.bg-circle-2', {
      scrollTrigger: {
        trigger: '.projects-section',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
      },
      x: -80,
      y: -30,
      duration: 2
    });
  }

  filterProjects(category: string) {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredProjects = [...this.projects];
    } else if (category === 'Featured') {
      this.filteredProjects = this.projects.filter(project => project.featured);
    }
    else if (category === 'Real-time') {
      this.filteredProjects = this.projects.filter(project => project.realtime);
    }
    else if (category === 'Full Stack') {
      this.filteredProjects = this.projects.filter(project => project.fullstack);
    }
     else {
      this.filteredProjects = this.projects.filter(project => 
        project.tags.some(tag => tag.toLowerCase().includes(category.toLowerCase()))
      );
    }
    
    // Reinitialize animations after filtering
    setTimeout(() => {
      this.initProjectsAnimation();
    }, 100);
  }

  trackByProject(index: number, project: any): string {
    return project.title + project.year;
  }
}