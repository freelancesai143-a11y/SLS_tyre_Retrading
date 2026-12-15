import { Component,inject } from '@angular/core';
import { EnquiryService } from '../../../../core/services/enquiry.service';

@Component({
  imports: [],
  selector: 'app-tyre-sizes',
  styleUrl: './tyre-sizes.scss',
  templateUrl: './tyre-sizes.html',
})
export class TyreSizes {


  private enquiryService = inject(EnquiryService);

  tyreCategories = [
    {
      name: 'Bus',
      sizes: [
        '10.00.25',
        '295/90R20',
        // '9.00-20',
        // '10.00-20',
        // '11.00-22.5',
        // '12.00-20'
      ]
    },
    {
      name: 'JCB',
      sizes: [
        '9.00.16',
        '13.00.24',
        '14.00.24',
        '14.00.25',
        '16.00.28'
        
      ]
    },
     {
      name: 'JCB Violin Tyres',
      sizes: [
       
        '16.9.28',
        
      ]
    },
    {
      name: 'OTR  Tyres',
      sizes: [
        
        '16.9.28',
        
      ]
    },
    {
      name: 'Mining Tyres',
      sizes: [
        '11.00.20',
        '12.00.20',
        
      ]
    },
    {
      name: 'Truck',
      sizes: [
        '10.00-20'
      ]
    },
    {
      name: 'Agriculture',
      sizes: [
        '13.6-28',
        '14.9-28'
      ]
    },
    // {
    //   name: 'Commercial',
    //   sizes: [
    //     '6.00-16',
    //     '7.00-16',
    //     '8.25-16'
    //   ]
    // }
  ];

  selectedCategory = this.tyreCategories[0];

  selectedSize: string = '';

  selectCategory(category: typeof this.selectedCategory): void {

    this.selectedCategory = category;

    this.selectedSize = '';

    this.enquiryService.selectTyre(category.name);

  }

  selectSize(size: string): void {

    this.selectedSize = size;

    this.enquiryService.selectTyre(
      this.selectedCategory.name,
      size
    );

  }

  customSize(): void {

    this.selectedSize = '';

    this.enquiryService.selectTyre(
      this.selectedCategory.name
    );

  }

}