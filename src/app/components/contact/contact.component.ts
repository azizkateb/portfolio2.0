import { Component, OnInit, HostListener, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import emailjs from 'emailjs-com';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  @ViewChild('contactSection') contactSection!: ElementRef;
  
  contactForm: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  errorMessage = '';
  
  // Animation states
  formVisible = false;
  socialVisible = false;
  
  // EmailJS Configuration - UPDATE THESE WITH YOUR ACTUAL CREDENTIALS
  emailJsServiceId = 'service_cvyuipr'; // Your EmailJS Service ID
  emailJsTemplateId = 'template_l4ewwdu'; // Your EmailJS Template ID
  emailJsPublicKey = 'SlRfaUUxWZn3YyPyn'; // Your EmailJS Public Key
  
  // Your email where messages will be sent
  yourEmail = 'azizlove657@gmail.com';
  
  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
    
    // Initialize EmailJS
    emailjs.init(this.emailJsPublicKey);
  }
  
  ngOnInit(): void {
    // Initialize theme
    this.checkTheme();
    
    // Listen for theme changes
    window.addEventListener('themeChanged', () => {
      this.checkTheme();
    });
    
    // Check EmailJS configuration
    console.log('EmailJS Config:', {
      serviceId: this.emailJsServiceId,
      templateId: this.emailJsTemplateId,
      publicKey: this.emailJsPublicKey
    });
  }
  
  checkTheme(): void {
    const isDarkTheme = document.body.classList.contains('dark-theme') || 
                       localStorage.getItem('theme') === 'dark';
    
    if (isDarkTheme) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }
  
  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    if (this.contactSection) {
      const elementPosition = this.contactSection.nativeElement.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      
      if (elementPosition < screenPosition) {
        this.formVisible = true;
        setTimeout(() => this.socialVisible = true, 300);
      }
    }
  }
  
  async onSubmit(): Promise<void> {
    if (this.contactForm.invalid || this.isSubmitting) {
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
      return;
    }
    
    this.isSubmitting = true;
    this.submitError = false;
    this.errorMessage = '';
    
    // Check if EmailJS is properly configured
    if (!this.emailJsPublicKey || this.emailJsPublicKey === '_nOyS4-nNJH8he2y3') {
      // EmailJS not configured - simulate success for testing
      setTimeout(() => {
        console.log('Form data (EmailJS not configured):', this.contactForm.value);
        this.submitSuccess = true;
        this.contactForm.reset();
        this.isSubmitting = false;
        
        setTimeout(() => {
          this.submitSuccess = false;
        }, 5000);
      }, 1500);
      return;
    }
    
    try {
      // Prepare template parameters for EmailJS
      const templateParams = {
        from_name: this.contactForm.value.name,
        from_email: this.contactForm.value.email,
        message: this.contactForm.value.message,
        to_email: this.yourEmail,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        reply_to: this.contactForm.value.email
      };
      
      console.log('Sending email with params:', templateParams);
      
      // Send email using EmailJS
      const response = await emailjs.send(
        this.emailJsServiceId,
        this.emailJsTemplateId,
        templateParams
      );
      
      console.log('Email sent successfully:', response);
      
      // Success handling
      this.submitSuccess = true;
      this.contactForm.reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        this.submitSuccess = false;
      }, 5000);
      
    } catch (error: any) {
      console.error('Error sending email:', error);
      this.submitError = true;
      
      // User-friendly error messages
      if (error.text) {
        try {
          const errorObj = JSON.parse(error.text);
          this.errorMessage = errorObj.message || 'Failed to send email';
        } catch {
          this.errorMessage = 'Failed to send email. Please try again.';
        }
      } else if (error.status === 0) {
        this.errorMessage = 'Network error. Please check your internet connection.';
      } else if (error.status === 400) {
        this.errorMessage = 'Invalid request. Please check your form data.';
      } else if (error.status === 401) {
        this.errorMessage = 'Email service configuration error.';
      } else {
        this.errorMessage = 'Failed to send message. Please try again later.';
      }
      
      // Auto-hide error after 5 seconds
      setTimeout(() => {
        this.submitError = false;
        this.errorMessage = '';
      }, 5000);
      
    } finally {
      this.isSubmitting = false;
    }
  }
  
  // Alternative method: Fallback to opening default mail client
  sendViaMailClient(): void {
    const subject = `Contact Form Message from ${this.contactForm.value.name}`;
    const body = `Name: ${this.contactForm.value.name}%0D%0AEmail: ${this.contactForm.value.email}%0D%0AMessage: ${this.contactForm.value.message}`;
    const mailtoLink = `mailto:${this.yourEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.open(mailtoLink, '_blank');
  }
  
  // Form control getters for template
  get name() { return this.contactForm.get('name'); }
  get email() { return this.contactForm.get('email'); }
  get message() { return this.contactForm.get('message'); }
}