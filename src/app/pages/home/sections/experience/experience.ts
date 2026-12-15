import { Component } from '@angular/core';

interface ExperienceImage {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {

  experience = {
    years: '20+',
    label: 'Years of Hands-on Experience',

    title: 'Skilled Hands. Trusted Workmanship.',

    description:
      'Our team includes skilled professionals with over 20 years of hands-on experience in tyre retreading. They bring practical knowledge, craftsmanship and attention to detail to every job.'
  };

  experienceImages: ExperienceImage[] = [

    // Add original photographs here when available.

    {
      src: 'images/experience/woker1.jpeg',
      alt: 'Experienced tyre retreading technician'
    },

    // {
    //   src: 'images/experience/team.jpeg',
    //   alt: 'SLS tyre retreading workshop team'
    // }

  ];

}