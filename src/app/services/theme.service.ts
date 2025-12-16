import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkMode = new BehaviorSubject<boolean>(true);
  isDarkMode = this.darkMode.asObservable();
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      // Check for saved theme preference only in browser
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        this.darkMode.next(savedTheme === 'dark');
      } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.darkMode.next(prefersDark);
      }
    } else {
      // Default to dark mode on server
      this.darkMode.next(true);
    }
  }

  toggleTheme() {
    if (!this.isBrowser) return;
    
    const newTheme = !this.darkMode.value;
    this.darkMode.next(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    this.applyTheme();
  }

  applyTheme() {
    if (!this.isBrowser) return;
    
    const theme = this.darkMode.value ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  }

  getCurrentTheme(): string {
    return this.darkMode.value ? 'dark' : 'light';
  }
}