import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-customer-feedback',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './customer-feedback.html',
  styleUrl: './customer-feedback.scss'
})
export class CustomerFeedback {

  private fb = inject(FormBuilder);

  private whatsappNumber = '919515183137';

  submitted = false;

  stars = [1, 2, 3, 4, 5];

  categories = [
    'Bus Tyres',
    'JCB Tyres',
    'JCB Violin Tyres',
    'Truck Tyres',
    'Agricultural Tyres',
    'Mining Tyres',
    'Heavy Duty Tyres',
    'OTR Tyres',
    'Other'
  ];

  ratingLabels: Record<number, string> = {
    0: 'Select your rating',
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent'
  };

  feedbackForm = this.fb.nonNullable.group({

    name: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.maxLength(80)
      ]
    ],

    company: [
      '',
      Validators.maxLength(100)
    ],

    category: [
      '',
      Validators.required
    ],

    rating: [
      0,
      [
        Validators.required,
        Validators.min(1),
        Validators.max(5)
      ]
    ],

    feedback: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.maxLength(500)
      ]
    ],

    publishConsent: [false]

  });

  get f() {

    return this.feedbackForm.controls;

  }

  get currentRating(): number {

    return this.f.rating.value;

  }

  setRating(rating: number): void {

    this.f.rating.setValue(rating);

    this.f.rating.markAsTouched();

  }

  submitFeedback(): void {

    this.submitted = true;

    if (this.feedbackForm.invalid) {

      this.feedbackForm.markAllAsTouched();

      return;

    }

    const data = this.feedbackForm.getRawValue();

    const message = [
      '*SLS TYRE RETREADING UNIT*',
      '*Customer Feedback*',
      '',
      `Customer Name: ${data.name.trim()}`,
      `Company: ${data.company.trim() || 'Not provided'}`,
      `Tyre Category: ${data.category}`,
      `Rating: ${data.rating}/5 ${'⭐'.repeat(data.rating)}`,
      `Experience: ${this.ratingLabels[data.rating]}`,
      '',
      '*Customer Feedback:*',
      data.feedback.trim(),
      '',
      `Permission to publish: ${
        data.publishConsent ? 'Yes' : 'No'
      }`
    ].join('\n');

    const whatsappUrl =
      `https://wa.me/${this.whatsappNumber}` +
      `?text=${encodeURIComponent(message)}`;

    window.location.assign(whatsappUrl);

  }

  resetForm(): void {

    this.feedbackForm.reset();

    this.submitted = false;

  }

}