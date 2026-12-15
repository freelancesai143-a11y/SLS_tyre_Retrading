import { Component, inject } from '@angular/core';
import { EnquiryService } from '../../../../core/services/enquiry.service';

interface GalleryImage {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  imageAvailable: boolean;
}

interface TyreCategory {
  name: string;
  label: string;
  galleryCategory: string;
  sizes: string[];
}

@Component({
  selector: 'app-tyre-showcase',
  standalone: true,
  imports: [],
  templateUrl: './tyre-showcase.html',
  styleUrl: './tyre-showcase.scss'
})
export class TyreShowcase {

  private enquiryService = inject(EnquiryService);

  // TYRE SIZES

  tyreCategories: TyreCategory[] = [
    {
      name: 'Bus',
      label: 'Bus Tyres',
      galleryCategory: 'Bus Tyres',
      sizes: [
        '10.00.25',
        '295/90R20'
      ]
    },
    {
      name: 'JCB',
      label: 'JCB Tyres',
      galleryCategory: 'JCB Tyres',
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
      label: 'JCB Violin Tyres',
      galleryCategory: 'JCB Tyres',
      sizes: [
        '16.9.28'
      ]
    },
    {
      name: 'OTR  Tyres',
      label: 'OTR Tyres',
      galleryCategory: 'OTR Tyres',
      sizes: [
        '16.9.28'
      ]
    },
    {
      name: 'Mining Tyres',
      label: 'Mining Tyres',
      galleryCategory: 'Mining Tyres',
      sizes: [
        '11.00.20',
        '12.00.20'
      ]
    },
    {
      name: 'Truck',
      label: 'Truck Tyres',
      galleryCategory: 'Truck Tyres',
      sizes: [
        '10.00-20'
      ]
    },
    {
      name: 'Agriculture',
      label: 'Agricultural Tyres',
      galleryCategory: 'Agricultural Tyres',
      sizes: [
        '13.6-28',
        '14.9-28'
      ]
    },
    {
      name: 'Heavy Duty',
      label: 'Heavy Duty Tyres',
      galleryCategory: 'Heavy Duty Tyres',
      sizes: []
    }
  ];

  // GALLERY IMAGES

  galleryGroups = [
    {
      category: 'Bus Tyres',
      folder: 'bus',
      images: [
        'bus.jpeg',
        'bus2.jpeg',
        'bus3.jpeg',
        'bus4.jpeg'
      ]
    },
    {
      category: 'JCB Tyres',
      folder: 'jcb',
      images: [
        'jcb.jpeg',
        'jcb2.jpeg',
        'jcb3.jpeg',
        'jcb4.jpeg',
        'jcb5.jpeg'
      ]
    },
    {
      category: 'Agricultural Tyres',
      folder: 'agriculture',
      images: [
        'agi_1.jpeg',
        'agi_2.jpeg',
        'agi_3.jpeg'
      ]
    },
    {
      category: 'Mining Tyres',
      folder: 'mining',
      images: [
        'min.jpeg',
        'min2.jpeg',
        'min3.jpeg',
        'min4.jpeg'
      ]
    },
    {
      category: 'Heavy Duty Tyres',
      folder: 'heavy-duty',
      images: [
        'hd_1.jpeg',
        'hd_2.jpeg',
        'hd_3.jpeg'
      ]
    },
    {
      category: 'OTR Tyres',
      folder: 'otr',
      images: [
        'otr.jpeg'
      ]
    }
  ];

  // WHY CHOOSE SLS

  benefits = [
    'High-quality retreading process',
    'Workers with 20+ years of experience',
    'Experienced and skilled technicians',
    'Quality retreading materials',
    'Affordable and competitive pricing',
    'On-time service'
  ];

  selectedCategory = this.tyreCategories[0];

  selectedGalleryCategory = 'All';

  selectedSize = '';

  selectedImage: GalleryImage | null = null;

  galleryCategories = [
    'All',
    ...this.galleryGroups.map(group => group.category)
  ];

  galleryImages: GalleryImage[] =
    this.galleryGroups.flatMap(group =>
      group.images.map((image, index) => ({
        id: `${group.folder}-${index + 1}`,
        title: group.category,
        category: group.category,
        src: `images/gallery/${group.folder}/${image}`,
        alt: `${group.category} photograph ${index + 1}`,
        imageAvailable: true
      }))
    );

  get filteredImages(): GalleryImage[] {

    return this.galleryImages.filter(image =>
      image.imageAvailable &&
      (
        this.selectedGalleryCategory === 'All' ||
        image.category === this.selectedGalleryCategory
      )
    );

  }

  // SELECT CATEGORY

  selectCategory(category: TyreCategory): void {

    this.selectedCategory = category;
    this.selectedGalleryCategory = category.galleryCategory;
    this.selectedSize = '';

    this.enquiryService.selectTyre(category.name);

  }

  // ENQUIRY

  enquire(category: TyreCategory, size: string = ''): void {

    this.selectCategory(category);

    this.selectedSize = size;

    this.enquiryService.selectTyre(category.name, size);

  }

  // FILTER GALLERY

  filterImages(category: string): void {

    this.selectedGalleryCategory = category;

  }

  // HANDLE MISSING IMAGE

  hideMissingImage(image: GalleryImage): void {

    image.imageAvailable = false;

  }

  // IMAGE PREVIEW

  openImage(
    image: GalleryImage,
    dialog: HTMLDialogElement
  ): void {

    this.selectedImage = image;

    dialog.showModal();

  }

  closeImage(dialog: HTMLDialogElement): void {

    dialog.close();

  }

  closeOnBackdrop(
    event: MouseEvent,
    dialog: HTMLDialogElement
  ): void {

    if (event.target === dialog) {
      dialog.close();
    }

  }

}