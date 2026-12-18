


// import {
//   Component,
//   inject,
//   effect,
//   untracked
// } from '@angular/core';

// import {
//   FormBuilder,
//   ReactiveFormsModule,
//   Validators
// } from '@angular/forms';

// import { EnquiryService } from
//   '../../../../core/services/enquiry.service';

// @Component({
//   selector: 'app-contact',
//   standalone: true,
//   imports: [ReactiveFormsModule],
//   templateUrl: './contact.html',
//   styleUrl: './contact.scss'
// })
// export class Contact{

//   private fb = inject(FormBuilder);
//   private enquiryService = inject(EnquiryService);

//   phoneNumber = '919515183137';

//   tyreCategories = [
//     { label: 'Bus Tyres', value: 'Bus' },
//     { label: 'Truck Tyres', value: 'Truck' },
//     { label: 'Agricultural Tyres', value: 'Tractor' },
//     { label: 'Commercial Tyres', value: 'Commercial' },
//     { label: 'Mining Tyres', value: 'Mining' },
//     { label: 'Heavy Duty Tyres', value: 'Heavy Duty' },
//     { label: 'OTR Tyres', value: 'OTR' },
//     { label: 'Other', value: 'Other' }
//   ];

//   quoteForm = this.fb.nonNullable.group({

//     name: [
//       '',
//       [Validators.required, Validators.pattern(/\S/)]
//     ],

//     category: ['', Validators.required],

//     tyreSize: [''],

//     quantity: [
//       1,
//       [
//         Validators.required,
//         Validators.min(1),
//         Validators.pattern(/^\d+$/)
//       ]
//     ],

//     message: ['']

//   });

//   constructor() {

//     effect(() => {

//       const selection = this.enquiryService.selection();

//       if (selection) {

//         untracked(() => {

//           this.quoteForm.patchValue({
//             category: selection.category,
//             tyreSize: selection.tyreSize
//           });

//         });

//       }

//     });

//   }

//   sendWhatsApp(): void {

//     if (this.quoteForm.invalid) {
//       this.quoteForm.markAllAsTouched();
//       return;
//     }

//     const data = this.quoteForm.getRawValue();

//     const message = `
// Hello SLS Tyre Retreading Unit,

// I would like to request a quotation.

// Customer Name: ${data.name.trim()}
// Tyre Category: ${data.category}
// Tyre Size: ${data.tyreSize || 'To be discussed'}
// Quantity: ${data.quantity}
// Additional Details: ${data.message || 'None'}

// Please share the availability and pricing.

// Thank you.
//     `.trim();

//     const url =
//       `https://wa.me/${this.phoneNumber}?text=` +
//       encodeURIComponent(message);

//     window.open(url, '_blank', 'noopener,noreferrer');

//   }

//   resetForm(): void {

//     this.enquiryService.clearSelection();

//     this.quoteForm.reset();

//   }

// }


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

import { EnquiryService } from '../../../../core/services/enquiry.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {

  private fb = inject(FormBuilder);

  private enquiryService = inject(EnquiryService);

  submitted = false;

  // =========================
  // BUSINESS INFORMATION
  // =========================

  readonly phoneNumber = '+91 95151 83137';

  readonly phoneLink = '+919515183137';

  readonly whatsappNumber = '919515183137';

  readonly email = 'slstyreunitmlg2025@gmail.com';

  readonly whatsappUrl =
    `https://wa.me/${this.whatsappNumber}`;

  readonly googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'SLS Tyre Retreading Unit, Sagar Road, Miryalaguda, Telangana 508207'
    );

  // =========================
  // TYRE CATEGORIES
  // =========================

  categories = [
    {
      value: 'Bus',
      label: 'Bus Tyres'
    },
    {
      value: 'Mini Bus',
      label: 'Mini Bus Tyres'
    },
    {
      value: 'JCB',
      label: 'JCB Tyres'
    },
    {
      value: 'JCB Violin Tyres',
      label: 'JCB Violin Tyres'
    },
    {
      value: 'Truck',
      label: 'Truck Tyres'
    },
    {
      value: 'Agriculture',
      label: 'Agricultural Tyres'
    },
    {
      value: 'Mining Tyres',
      label: 'Mining Tyres'
    },
    {
      value: 'Heavy Duty',
      label: 'Heavy Duty Tyres'
    },
    {
      value: 'OTR Tyres',
      label: 'OTR Tyres'
    },
    {
      value: 'Commercial',
      label: 'Commercial Tyres'
    },
    {
      value: 'Other',
      label: 'Other'
    }
  ];

  // =========================
  // SOCIAL MEDIA LINKS
  // =========================

  socialLinks = [
    {
      name: 'WhatsApp',
      icon: 'fa-brands fa-whatsapp',
      className: 'whatsapp',
      description: 'టైర్ సైజు పంపించి వివరాలు అడగండి',
      url: 'https://wa.me/919515183137'
    },
    {
      name: 'Instagram',
      icon: 'fa-brands fa-instagram',
      className: 'instagram',
      description: '@sls_tyres_unit_mlg — Tyre tips & offers',
      url: 'https://www.instagram.com/sls_tyres_unit_mlg/'
    },
    {
      name: 'YouTube',
      icon: 'fa-brands fa-youtube',
      className: 'youtube',
      description: '@SLSTyresMiryalaguda — మా పని videos',
      url: 'https://www.youtube.com/@SLSTyresMiryalaguda'
    },
    {
      name: 'Facebook',
      icon: 'fa-brands fa-facebook',
      className: 'facebook',
      description: 'SLS TYRE UNIT MLG',
      url: 'https://www.facebook.com/slstyreunitmlg/' // Add actual Facebook page URL
    },
    {
      name: 'Google Review',
      icon: 'fa-brands fa-google',
      className: 'google-review',
      description: 'పని నచ్చితే review పెట్టండి',
        url: 'https://www.google.com/search?hl=en-IN&gl=in&q=VH53%2BM8J+SLS+Tyre+Retreading+Unit,+Miryalaguda+Industrial+Area,+Miryalaguda,+Telangana+508207&ludocid=9535363260803387990&lsig=AB86z5WxCJI1yPbxCXYAZzcjX70s#lrd=0x3a352f0023fc85c7:0x84546a5d7c7f1256,3'

    }
  ];

  // =========================
  // QUOTATION FORM
  // =========================

  quoteForm = this.fb.nonNullable.group({

    name: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.maxLength(80)
      ]
    ],

    category: [
      '',
      Validators.required
    ],

    tyreSize: [
      '',
      Validators.maxLength(60)
    ],

    quantity: [
      1,
      [
        Validators.required,
        Validators.min(1),
        Validators.pattern(/^[1-9]\d*$/)
      ]
    ],

    message: [
      '',
      Validators.maxLength(500)
    ]

  });

  // =========================
  // AUTOMATIC TYRE SELECTION
  // =========================

  constructor() {

    effect(() => {

      const selection = this.enquiryService.selection();

      if (selection) {

        untracked(() => {

          this.quoteForm.patchValue({

            category: this.resolveCategory(
              selection.category
            ),

            tyreSize: selection.tyreSize

          });

        });

      }

    });

  }

  // MATCH CATEGORY VALUES FROM OTHER COMPONENTS

  private resolveCategory(category: string): string {

    const normalized = category
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');

    const aliases: Record<string, string> = {
      'tractor': 'Agriculture',
      'tractor tyres': 'Agriculture',
      'agriculture tyres': 'Agriculture',
      'mining': 'Mining Tyres',
      'otr': 'OTR Tyres'
    };

    if (aliases[normalized]) {
      return aliases[normalized];
    }

    const matched = this.categories.find(item =>

      item.value.toLowerCase() === normalized ||

      item.label.toLowerCase() === normalized

    );

    return matched?.value || 'Other';

  }

  // FORM CONTROLS

  get f() {

    return this.quoteForm.controls;

  }

  // =========================
  // SUBMIT WHATSAPP QUOTATION
  // =========================

  submitQuote(): void {

    this.submitted = true;

    if (this.quoteForm.invalid) {

      this.quoteForm.markAllAsTouched();

      return;

    }

    const data = this.quoteForm.getRawValue();

    const categoryLabel =
      this.categories.find(
        item => item.value === data.category
      )?.label || data.category;

    const message = [
      '*SLS TYRE RETREADING UNIT*',
      '*Quotation Request*',
      '',
      `Customer Name: ${data.name.trim()}`,
      `Tyre Category: ${categoryLabel}`,
      `Tyre Size: ${data.tyreSize.trim() || 'Not specified'}`,
      `Quantity: ${data.quantity}`,
      '',
      '*Additional Requirements:*',
      data.message.trim() || 'None',
      '',
      'Please provide the current quotation.',
      'Thank you.'
    ].join('\n');

    const url =
      `${this.whatsappUrl}?text=${encodeURIComponent(message)}`;

    window.location.assign(url);

  }

  // =========================
  // RESET FORM
  // =========================

  resetForm(): void {

    this.enquiryService.clearSelection();

    this.quoteForm.reset();

    this.submitted = false;

  }

}