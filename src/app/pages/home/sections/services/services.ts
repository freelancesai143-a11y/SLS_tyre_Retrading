import { Component,inject  } from '@angular/core';
import { EnquiryService } from
  '../../../../core/services/enquiry.service';

@Component({
  imports: [],
  selector: 'app-services',
  styleUrl: './services.scss',
  templateUrl: './services.html',
})
export class Services {



  services = [
    {
      id: 'bus',
      category: 'PASSENGER TRANSPORT',
      title: 'Bus Tyre Retreading',
      description:
        'Retreading solutions for suitable bus tyres, helping transport operators extend tyre life and manage operating costs.',
      image: 'images/services/bus-tyre.webp',
      alt: 'Bus tyre with commercial tread pattern',
      imageAvailable: false,
      featured: true
    },
    {
      id: 'truck',
      category: 'HEAVY DUTY',
      title: 'Truck Tyre Retreading',
      description:
        'Retreading solutions for suitable heavy-duty truck and commercial vehicle tyres.',
      image: 'images/services/truck-tyre.webp',
      alt: 'Heavy-duty truck tyre and tread pattern',
      imageAvailable: false,
      featured: false
    },
    {
      id: 'tractor',
      category: 'AGRICULTURE',
      title: 'Tractor Tyre Retreading',
      description:
        'Retreading solutions for suitable agricultural tractor tyre casings.',
      image: 'images/services/tractor-tyre.webp',
      alt: 'Agricultural tractor tyre with deep tread pattern',
      imageAvailable: false,
      featured: false
    },
    {
      id: 'commercial',
      category: 'INDUSTRIAL',
      title: 'Commercial Tyre Retreading',
      description:
        'Explore retreading options for suitable industrial and commercial tyres.',
      image: 'images/services/commercial-tyre.webp',
      alt: 'Commercial tyre with industrial tread pattern',
      imageAvailable: false,
      featured: false
    }
  ];

  private enquiryService = inject(EnquiryService);

enquire(serviceId: string): void {

  const categories: Record<string, string> = {
    bus: 'Bus',
    truck: 'Truck',
    tractor: 'Tractor',
    commercial: 'Commercial',
    mining: 'Mining',
    'heavy-duty': 'Heavy Duty',
    otr: 'OTR'
  };

  if (categories[serviceId]) {

    this.enquiryService.selectTyre(
      categories[serviceId]
    );

  }

}

}