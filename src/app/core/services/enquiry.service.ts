import { Injectable, signal } from '@angular/core';

export interface EnquirySelection {
  category: string;
  tyreSize: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {

  private readonly selectedEnquiry =
    signal<EnquirySelection | null>(null);

  readonly selection = this.selectedEnquiry.asReadonly();

  selectTyre(category: string, tyreSize: string = ''): void {
    this.selectedEnquiry.set({
      category,
      tyreSize
    });
  }

  clearSelection(): void {
    this.selectedEnquiry.set(null);
  }

}