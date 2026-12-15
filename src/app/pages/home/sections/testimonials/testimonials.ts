import { Component } from '@angular/core';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  category: string;
  rating: number;
  review: string;
  image?: string;
  approved: boolean;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class Testimonials {

  testimonials: Testimonial[] = [

    // Add approved customer testimonials here.

  ];

  stars = [1, 2, 3, 4, 5];

  visibleCount = 3;

  get approvedTestimonials(): Testimonial[] {

    return this.testimonials.filter(
      testimonial => testimonial.approved
    );

  }

  get visibleTestimonials(): Testimonial[] {

    return this.approvedTestimonials.slice(
      0,
      this.visibleCount
    );

  }

  showMore(): void {

    this.visibleCount += 3;

  }

  showLess(): void {

    this.visibleCount = 3;

  }

  getInitials(name: string): string {

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(word => word.charAt(0).toUpperCase())
      .join('');

  }

  hideImage(testimonial: Testimonial): void {

    testimonial.image = undefined;

  }

}