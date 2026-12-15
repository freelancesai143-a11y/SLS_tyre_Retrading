import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-benefits',
  styleUrl: './benefits.scss',
  templateUrl: './benefits.html',
})
export class Benefits {
   benefits = [
    {
      icon: '₹',
      title: 'Smarter Operating Costs',
      description: 'Get more value from suitable casings.'
    },
    {
      icon: '✓',
      title: 'Inspection Matters',
      description: 'Casing condition comes first.'
    },
    {
      icon: '♻',
      title: 'Less Tyre Waste',
      description: 'Reuse suitable tyre casings.'
    }
  ];
}
