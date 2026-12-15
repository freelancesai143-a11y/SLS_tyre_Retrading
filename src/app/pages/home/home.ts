import { Component } from '@angular/core';
import { inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';


import { Hero } from './sections/hero/hero';
import { Benefits } from './sections/benefits/benefits';
import { About } from './sections/about/about';
import { Services } from './sections/services/services';
import { Process } from './sections/process/process';
import { TyreSizes } from './sections/tyre-sizes/tyre-sizes';
import { EnquiryService } from '../../core/services/enquiry.service';
import { effect, untracked } from '@angular/core';
import { Gallery } from './sections/gallery/gallery';
import { Faq } from './sections/faq/faq';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { TyreShowcase } from './sections/tyre-showcase/tyre-showcase';
import { Testimonials } from './sections/testimonials/testimonials';
import { CustomerFeedback } from './sections/customer-feedback/customer-feedback';
import { ProcessMultipleImg } from './sections/process-multiple-img/process-multiple-img';

@Component({
  imports: [ReactiveFormsModule,Hero,Benefits, About, Services, Process, Faq, Contact, Experience, TyreShowcase,Testimonials,CustomerFeedback, ProcessMultipleImg ], 
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {

  private enquiryService = inject(EnquiryService);

  private fb = inject(FormBuilder);

galleryImages: { src: string; title: string }[] = [];

quoteForm = this.fb.nonNullable.group({
  name: ['', Validators.required],
  category: ['', Validators.required],
  tyreSize: [''],
  quantity: [1, [Validators.required, Validators.min(1)]],
  message: ['']
});

private readonly syncEnquiry = effect(() => {

  const selection = this.enquiryService.selection();

  if (selection) {

    untracked(() => {

      this.quoteForm.patchValue({
        category: selection.category,
        tyreSize: selection.tyreSize
      });

    });

  }

});

sendWhatsApp(): void {
  if (this.quoteForm.invalid) {
    this.quoteForm.markAllAsTouched();
    return;
  }

  const data = this.quoteForm.getRawValue();

  const message = `
Hello SLS Tyre Retreading Unit,

I would like to request a quote.

Name: ${data.name}
Tyre Category: ${data.category}
Tyre Size: ${data.tyreSize || 'To be discussed'}
Quantity: ${data.quantity}
Additional Details: ${data.message || 'None'}

Please share the availability and pricing.
  `.trim();

  const url =
    'https://wa.me/919515183137?text=' +
    encodeURIComponent(message);

  window.open(url, '_blank', 'noopener,noreferrer');
}

  processSteps = [
  {
    title: 'Inspection & Cleaning',
    description: 'The tyre casing is inspected and cleaned.'
  },
  {
    title: 'Buffing',
    description: 'The worn tread surface is prepared.'
  },
  {
    title: 'New Tread Application',
    description: 'Suitable new tread material is applied.'
  },
  {
    title: 'Curing',
    description: 'The retreading material is bonded through curing.'
  },
  {
    title: 'Final Inspection',
    description: 'The retreaded tyre is checked before completion.'
  }
];

tyreCategories = [
  {
    name: 'Tractor',
    sizes: ['12.4-28', '13.6-28', '14.9-28']
  },
  {
    name: 'Bus',
    sizes: ['9.00-20', '10.00-20', '11.00-22.5', '12.00-20']
  },
  {
    name: 'Truck',
    sizes: ['7.50-16', '8.25-16', '9.00-20', '10.00-20']
  },
  {
    name: 'Commercial',
    sizes: ['6.00-16', '7.00-16', '8.25-16']
  }
];

selectedCategory = this.tyreCategories[0];
selectedSize: string = '';

selectCategory(category: typeof this.selectedCategory): void {
  this.selectedCategory = category;
  this.selectedSize = '';

  this.quoteForm.patchValue({
    category: category.name,
    tyreSize: ''
  });
}

selectSize(size: string): void {
  this.selectedSize = size;

  this.quoteForm.patchValue({
    category: this.selectedCategory.name,
    tyreSize: size
  });
}


// galleryImages = [
//   {
//     src: 'images/tractor-tyre.jpg',
//     title: 'Tractor Tyres'
//   },
//   {
//     src: 'images/truck-tyre.jpg',
//     title: 'Truck Tyres'
//   },
//   {
//     src: 'images/bus-tyre.jpg',
//     title: 'Bus Tyres'
//   }
// ];
}
