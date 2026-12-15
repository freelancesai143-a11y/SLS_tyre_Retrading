


import {
  Component,
  inject,
  effect,
  untracked
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { EnquiryService } from
  '../../../../core/services/enquiry.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact{

  private fb = inject(FormBuilder);
  private enquiryService = inject(EnquiryService);

  phoneNumber = '919515183137';

  tyreCategories = [
    { label: 'Bus Tyres', value: 'Bus' },
    { label: 'Truck Tyres', value: 'Truck' },
    { label: 'Agricultural Tyres', value: 'Tractor' },
    { label: 'Commercial Tyres', value: 'Commercial' },
    { label: 'Mining Tyres', value: 'Mining' },
    { label: 'Heavy Duty Tyres', value: 'Heavy Duty' },
    { label: 'OTR Tyres', value: 'OTR' },
    { label: 'Other', value: 'Other' }
  ];

  quoteForm = this.fb.nonNullable.group({

    name: [
      '',
      [Validators.required, Validators.pattern(/\S/)]
    ],

    category: ['', Validators.required],

    tyreSize: [''],

    quantity: [
      1,
      [
        Validators.required,
        Validators.min(1),
        Validators.pattern(/^\d+$/)
      ]
    ],

    message: ['']

  });

  constructor() {

    effect(() => {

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

  }

  sendWhatsApp(): void {

    if (this.quoteForm.invalid) {
      this.quoteForm.markAllAsTouched();
      return;
    }

    const data = this.quoteForm.getRawValue();

    const message = `
Hello SLS Tyre Retreading Unit,

I would like to request a quotation.

Customer Name: ${data.name.trim()}
Tyre Category: ${data.category}
Tyre Size: ${data.tyreSize || 'To be discussed'}
Quantity: ${data.quantity}
Additional Details: ${data.message || 'None'}

Please share the availability and pricing.

Thank you.
    `.trim();

    const url =
      `https://wa.me/${this.phoneNumber}?text=` +
      encodeURIComponent(message);

    window.open(url, '_blank', 'noopener,noreferrer');

  }

  resetForm(): void {

    this.enquiryService.clearSelection();

    this.quoteForm.reset();

  }

}