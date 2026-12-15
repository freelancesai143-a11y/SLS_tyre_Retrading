// import { Component } from '@angular/core';

// @Component({
//   imports: [],
//   selector: 'app-process-multiple-img',
//   styleUrl: './process-multiple-img.scss',
//   templateUrl: './process-multiple-img.html',
// })
// export class ProcessMultipleImg {}


//==========================================

import { Component } from '@angular/core';

interface ProcessImage {
  src: string;
  alt: string;
  imageAvailable: boolean;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  images: ProcessImage[];
}

@Component({
  selector: 'app-process-multipleimg',
  standalone: true,
  imports: [],
  styleUrl: './process-multiple-img.scss',
   templateUrl: './process-multiple-img.html',
})
export class ProcessMultipleImg {

  selectedImage: ProcessImage | null = null;

  processSteps: ProcessStep[] = [

    // STEP 01

    {
      number: '01',
      title: 'Tyre Inspection',
      description:
        'Every tyre is carefully inspected to identify damage, casing condition and suitability for retreading.',

      images: [
        {
          src: 'images/process/step-01/inspection1.jpeg',
          alt: 'Initial tyre inspection',
          imageAvailable: true
        },
        {
          src: 'images/process/step-01/inspection2.jpeg',
          alt: 'Tyre condition assessment',
          imageAvailable: true
        },
        {
          src: 'images/process/step-01/inspection3.jpeg',
          alt: 'Tyre casing inspection',
          imageAvailable: true
        }
      ]
    },

    // STEP 02

    {
      number: '02',
      title: 'Buffing',
      description:
        'The worn tread is removed using buffing equipment to prepare the tyre surface for retreading.',

      images: [
        {
          src: 'images/process/step-02/buffing1.jpeg',
          alt: 'Tyre buffing machine',
          imageAvailable: true
        },
        {
          src: 'images/process/step-02/buffing2.jpeg',
          alt: 'Tyre surface preparation',
          imageAvailable: true
        }
      ]
    },

    // STEP 03

    {
      number: '03',
      title: 'Repair & Preparation',
      description:
        'Repairable damage is addressed by skilled technicians, and the tyre surface is prepared for tread application.',

      images: [
        {
          src: 'images/process/step-03/repair1.jpeg',
          alt: 'Tyre repair process',
          imageAvailable: true
        },
        {
          src: 'images/process/step-03/repair2.jpeg',
          alt: 'Tyre repair and preparation',
          imageAvailable: true
        }
      ]
    },

    // STEP 04

    {
      number: '04',
      title: 'Tread Application',
      description:
        'New tread material is applied to the prepared tyre casing using the appropriate retreading process.',

      images: [
        {
          src: 'images/process/step-04/tread1.avif',
          alt: 'New tyre tread application',
          imageAvailable: true
        },
        {
          src: 'images/process/step-04/tread2.jpeg',
          alt: 'Tread fitting process',
          imageAvailable: true
        }
      ]
    },

    // STEP 05

    {
      number: '05',
      title: 'Curing & Final Inspection',
      description:
        'The retreaded tyre undergoes curing and final quality inspection before being prepared for delivery.',

      images: [
        {
          src: 'images/process/step-05/curing1.jpeg',
          alt: 'Tyre curing equipment',
          imageAvailable: true
        },
        {
          src: 'images/process/step-05/curing2.jpeg',
          alt: 'Final retreaded tyre inspection',
          imageAvailable: true
        }
      ]
    }

  ];

  // AVAILABLE IMAGES

  getAvailableImages(step: ProcessStep): ProcessImage[] {

    return step.images.filter(
      image => image.imageAvailable
    );

  }

  // HANDLE MISSING IMAGES

  hideMissingImage(image: ProcessImage): void {

    image.imageAvailable = false;

  }

  // OPEN FULL SIZE IMAGE

  openImage(
    image: ProcessImage,
    dialog: HTMLDialogElement
  ): void {

    this.selectedImage = image;

    dialog.showModal();

  }

  // CLOSE IMAGE PREVIEW

  closeImage(dialog: HTMLDialogElement): void {

    dialog.close();

  }

  // CLOSE WHEN CLICKING OUTSIDE

  closeOnBackdrop(
    event: MouseEvent,
    dialog: HTMLDialogElement
  ): void {

    if (event.target === dialog) {

      dialog.close();

    }

  }

}
