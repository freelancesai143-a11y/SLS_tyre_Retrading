import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-faq',
  styleUrl: './faq.scss',
  templateUrl: './faq.html',
})
export class Faq {

  // activeIndex: number | null = 0;

  faqs = [
    {
      question: 'What is tyre retreading?',
      answer:
        'Tyre retreading is the process of replacing worn tread on a suitable existing tyre casing with new tread material.'
    },
    {
      question: 'Do you provide bus tyre retreading?',
      answer:
        'Yes. Bus tyre retreading is one of our primary services. Contact us for tyre sizes, casing inspection and current pricing.'
    },
    {
      question: 'Which types of tyres can I enquire about?',
      answer:
        'You can enquire about bus, truck, agricultural, mining, heavy-duty and OTR tyre requirements. Contact our team to confirm availability and suitability.'
    },
    {
      question: 'Can every tyre be retreaded?',
      answer:
        'No. Each tyre casing must be inspected to determine whether it is suitable for retreading.'
    },
    {
      question: 'What are the benefits of tyre retreading?',
      answer:
        'Retreading can extend the usable life of suitable tyre casings, reduce replacement expenses and help reduce tyre waste.'
    },
    {
      question: 'How much does tyre retreading cost?',
      answer:
        'Pricing depends on tyre size, casing condition and tread requirements. Contact us for a quotation.'
    },
    {
      question: 'How long does the retreading process take?',
      answer:
        'Completion time depends on the tyre condition, retreading requirements and workshop availability. Please contact our team for an estimated completion time.'
    },
    {
      question: 'Where is SLS Tyre Retreading Unit located?',
      answer:
        'D.R. No. 19-1033/A, Sagar Road, Miryalaguda, Nalgonda District, Telangana - 508207.'
    },
{
  question: 'How can I request a quotation?',
  answer:
    'You can request a quotation by calling or sending a WhatsApp message to +91 95151 83137, emailing slstyreunitmlg2025@gmail.com, or completing the quotation form on our website.'
}
  ];

  // toggleFaq(index: number): void {

  //   this.activeIndex =
  //     this.activeIndex === index ? null : index;

  // }

}