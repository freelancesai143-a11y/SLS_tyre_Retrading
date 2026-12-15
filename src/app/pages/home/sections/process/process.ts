import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-process',
  styleUrl: './process.scss',
  templateUrl: './process.html',
})
export class Process {

  processSteps = [
    {
      number: '01',
      title: 'Inspection & Cleaning',
      description:
        'The tyre casing is inspected and cleaned to determine its suitability for retreading.',
      image: 'images/01_4.jpeg',
      alt: 'Technician inspecting and cleaning a tyre casing',
      imageAvailable: true
    },
    {
      number: '02',
      title: 'Buffing',
      description:
        'The worn tread surface is prepared for new tread application.',
      image: 'images/02_01.jpeg',
      alt: 'Tyre buffing machine preparing the worn tread surface',
      imageAvailable: true
    },
    {
      number: '03',
      title: 'New Tread Application',
      description:
        'Suitable new tread material is applied to the prepared tyre casing.',
      image: 'images/process/03-tread-application.webp',
      alt: 'Application of new tread material to a prepared tyre casing',
      imageAvailable: false
    },
    {
      number: '04',
      title: 'Curing',
      description:
        'The retreading material is bonded to the tyre casing through curing.',
      image: 'images/process/04-curing.webp',
      alt: 'Tyre curing equipment used during the retreading process',
      imageAvailable: false
    },
    {
      number: '05',
      title: 'Final Inspection',
      description:
        'The completed retreaded tyre is checked before completion.',
      image: 'images/process/05-final-inspection.webp',
      alt: 'Technician performing final inspection of a retreaded tyre',
      imageAvailable: false
    }
  ];

}