import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {





  about = {
    label: 'ABOUT SLS',

    heading: 'Built for the road.',

    subheading: 'Made to keep you moving.',

    description: [
      'SLS Tyre Retreading Unit is located in Miryalaguda, Telangana. We provide retreading solutions for suitable agricultural and commercial vehicle tyres.',

      'Our focus is to help customers extend the usable life of suitable tyre casings and manage their tyre expenses.'
    ]
  };

}