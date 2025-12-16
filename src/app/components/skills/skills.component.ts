import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


// Define interfaces for type safety
interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface TechnicalSkill {
  name: string;
  level: number;
  icon: string;
  color: string;
  yearr : number;
  projets: number;
}

interface OtherSkill {
  name: string;
  icon: string;
  level: number;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent implements OnInit, AfterViewInit {
  private isBrowser: boolean;

  // Timeline animation data with proper typing
  timelineData: TimelineItem[] = [
    { 
      year: '2024', 
      title: 'Started with HTML/CSS', 
      description: 'Learned the fundamentals of web development and responsive design', 
      icon: '</>',
      color: '#10b981'
    },
    { 
      year: '2024', 
      title: 'JavaScript Mastery', 
      description: 'Dived deep into JavaScript, ES6+ features, and DOM manipulation', 
      icon: '☕︎',
      color: '#f59e0b'
    },
    { 
      year: '2025', 
      title: 'TypeScript & Angular', 
      description: 'Adopted TypeScript and Angular framework for enterprise applications', 
      icon: '🅰️',
      color: '#6366f1'
    },
    { 
      year: '2025', 
      title: 'Advanced Animations', 
      description: 'Mastered GSAP, scroll animations, and interactive UI effects', 
      icon: '🎨',
      color: '#8b5cf6'
    },
    { 
      year: '2026', 
      title: 'Full Stack Development', 
      description: 'Expanded to backend, databases, and cloud deployment', 
      icon: '👨‍💻',
      color: '#ec4899'
    }
  ];

  // Technical Skills with proper typing
  technicalSkills: TechnicalSkill[] = [
    { name: 'Angular', level: 90, icon: '🅰️', color: '#dd0031', yearr:2,projets:20 },
    { name: 'TypeScript', level: 88, icon: '📘', color: '#3178c6',yearr : 2 , projets : 20 },
    { name: 'HTML/CSS/SCSS', level: 95, icon: '🎨', color: '#e34f26',yearr : 3 , projets : 35 },
    { name: 'JavaScript', level: 90, icon: '☕︎', color: '#f7df1e',yearr : 3 , projets : 30 },
    { name: 'RxJS', level: 15, icon: '🌀', color: '#ff4081' ,yearr : 1 , projets : 3},
    { name: 'Node.js', level: 80, icon: '🟢', color: '#339933',yearr : 2 , projets : 20 },
    { name: 'GSAP Animations', level: 55, icon: '✨', color: '#88ce02',yearr : 1 , projets : 9 },
    { name: 'Responsive Design', level: 82, icon: '📱', color: '#007acc',yearr : 2 , projets : 34 }
  ];

  // Other Skills with proper typing
  otherSkills: OtherSkill[] = [
    { name: 'Git & GitHub', icon: '🐙', level: 90 },
    { name: 'REST APIs', icon: '🔌', level: 85 },
    { name: 'UI/UX Design', icon: '🎯', level: 80 },
    { name: 'Testing (Jasmine/Karma)', icon: '🧪', level: 75 },
    { name: 'Performance Optimization', icon: '⚡', level: 85 },
    { name: 'CI/CD', icon: '🚀', level: 70 },
    { name: 'Agile/Scrum', icon: '📊', level: 75 },
    { name: 'Problem Solving', icon: '🧩', level: 90 }
  ];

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
      // Add a small delay to ensure DOM is fully rendered
      setTimeout(() => {
        this.setInitialTimelineState();
        this.initSkillsAnimation();
        this.initEnhancedTimelineAnimation();
      }, 100);
    }
  }

  // Set initial hidden state for timeline elements
  setInitialTimelineState() {
    if (!this.isBrowser || typeof document === 'undefined') return;

    try {
      // Set initial state for timeline nodes
      const timelineNodes = document.querySelectorAll('.timeline-node');
      timelineNodes.forEach((node: any) => {
        gsap.set(node, {
          scale: 0,
          opacity: 0
        });
      });

      // Set initial state for timeline content
      const timelineContents = document.querySelectorAll('.timeline-content');
      timelineContents.forEach((content: any) => {
        gsap.set(content, {
          x: 30,
          opacity: 0,
          scale: 0.95
        });
      });

      // Set initial state for timeline connectors
      const timelineConnectors = document.querySelectorAll('.timeline-connector');
      timelineConnectors.forEach((connector: any) => {
        gsap.set(connector, {
          scaleY: 0,
          opacity: 0,
          transformOrigin: 'top center'
        });
      });

      // Set initial state for inner content elements
      const timelineTitles = document.querySelectorAll('.timeline-title');
      timelineTitles.forEach((title: any) => {
        gsap.set(title, {
          y: 20,
          opacity: 0
        });
      });

      const timelineDescriptions = document.querySelectorAll('.timeline-description');
      timelineDescriptions.forEach((description: any) => {
        gsap.set(description, {
          y: 20,
          opacity: 0
        });
      });

      const timelineProgress = document.querySelectorAll('.timeline-progress');
      timelineProgress.forEach((progress: any) => {
        gsap.set(progress, {
          y: 20,
          opacity: 0
        });
      });

      // Set initial state for progress fills
      const progressFills = document.querySelectorAll('.progress-fill');
      progressFills.forEach((fill: any) => {
        gsap.set(fill, {
          width: 0
        });
      });
    } catch (error) {
      console.error('Error setting initial timeline state:', error);
    }
  }

  initSkillsAnimation() {
    if (!this.isBrowser) return;

    try {
      // Animate progress bars with delay
      const skillProgressBars = document.querySelectorAll('.skill-progress');
      if (skillProgressBars.length > 0) {
        gsap.from(skillProgressBars, {
          scrollTrigger: {
            trigger: '.technical-skills',
            start: 'top 70%',
            end: 'top 30%',
            toggleActions: 'play none none reverse'
          },
          width: 0,
          duration: 1.5,
          stagger: 0.2,
          ease: 'power3.out'
        });
      }

      // Animate skill percentage numbers
      const skillPercents = document.querySelectorAll('.skill-percent');
      if (skillPercents.length > 0) {
        gsap.from(skillPercents, {
          scrollTrigger: {
            trigger: '.technical-skills',
            start: 'top 70%',
            end: 'top 30%',
            toggleActions: 'play none none reverse'
          },
          innerText: 0,
          duration: 2.5,
          snap: { innerText: 1 },
          stagger: 0.2,
          ease: 'power3.out'
        });
      }
      

      // Animate skill tags with bounce effect
      const skillTags = document.querySelectorAll('.skill-tag');
      if (skillTags.length > 0) {
        gsap.from(skillTags, {
          scrollTrigger: {
            trigger: '.other-skills',
            start: 'top 80%',
            end: 'top 40%',
            toggleActions: 'play none none reverse'
          },
          scale: 0,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)'
        });
      }
    } catch (error) {
      console.error('Skills animation error:', error);
    }
  }

  initEnhancedTimelineAnimation() {
    if (!this.isBrowser) return;

    try {
      // Create a timeline with scroll trigger
      const mainTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.timeline-section',
          start: 'top 70%',
          end: 'bottom center',
          scrub: 1.5,
          toggleActions: 'play none none reverse',
          markers: false
        }
      });

      // Animate timeline nodes with staggered delay
      this.timelineData.forEach((item, i) => {
        const node = document.querySelectorAll('.timeline-node')[i];
        const content = document.querySelectorAll('.timeline-content')[i];
        const connector = document.querySelectorAll('.timeline-connector')[i];
        const title = content?.querySelector('.timeline-title');
        const description = content?.querySelector('.timeline-description');
        const progress = content?.querySelector('.timeline-progress');
        const progressFill = content?.querySelector('.progress-fill');
        
        if (node) {
          // Node animation with shake
          mainTimeline.to(node, {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'elastic.out(1, 0.5)',
            delay: i * 3,
            onStart: () => this.addNodeShake(node)
          }, 0);

          // Add color pulse animation to node
          this.addColorPulseAnimation(node, item.color);
        }

        if (content) {
          // Content animation
          mainTimeline.to(content, {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            delay: i * 3 
          }, 0);
        }

        if (connector) {
          // Connector animation
          mainTimeline.to(connector, {
            scaleY: 1,
            opacity: 0.6,
            duration: 0.8,
            ease: 'power2.inOut',
            transformOrigin: 'top center',
            delay: i * 3
          }, 0);
        }

        if (title) {
          // Title animation
          mainTimeline.to(title, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 3
          }, 0);
        }

        if (description) {
          // Description animation
          mainTimeline.to(description, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 3
          }, 0);
        }

        if (progress) {
          // Progress container animation
          mainTimeline.to(progress, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 3
          }, 0);
        }

        if (progressFill) {
          // Progress fill animation
          mainTimeline.to(progressFill, {
            width: `${(i + 1) * 20}%`,
            duration: 1.2,
            ease: 'power3.out',
            delay: i * 3
          }, 0);
        }
      });

      // Add parallax effect to timeline items
      const timelineItems = document.querySelectorAll('.timeline-item');
      if (timelineItems.length > 0) {
        timelineItems.forEach((item: any, i: number) => {
          gsap.from(item, {
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              end: 'top 40%',
              scrub: 1
            },
            y: 30 * (i % 2 === 0 ? 1 : -1),
            opacity: 0.5,
            duration: 1.5,
            ease: 'power1.inOut'
          });
        });
      }
    } catch (error) {
      console.error('Timeline animation error:', error);
    }
  }

  addNodeShake(node: any) {
    if (!node) return;
    
    try {
      // Create a subtle shake animation
      gsap.to(node, {
        rotation: 2,
        duration: 0.1,
        yoyo: true,
        repeat: 5,
        ease: 'power1.inOut',
        onComplete: () => {
          gsap.to(node, {
            rotation: 0,
            duration: 0.2,
            ease: 'elastic.out(1, 0.5)'
          });
        }
      });
    } catch (error) {
      console.error('Node shake animation error:', error);
    }
  }

  addColorPulseAnimation(node: any, color: string) {
    if (!node) return;
    
    try {
      // Create pulsing effect
      gsap.to(node, {
        boxShadow: `0 0 20px ${color}40`,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    } catch (error) {
      console.error('Color pulse animation error:', error);
    }
  }

  getStars(level: number): string {
    const stars = '★★★★★';
    const filledStars = Math.round(level / 20);
    return stars.substring(0, filledStars) + '☆'.repeat(5 - filledStars);
  }

  // Add missing scrollToSection method
  scrollToSection(sectionId: string) {
    if (!this.isBrowser) return;
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}