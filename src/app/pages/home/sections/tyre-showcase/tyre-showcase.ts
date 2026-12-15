import { Component, inject } from '@angular/core';
import { EnquiryService } from '../../../../core/services/enquiry.service';

interface GalleryImage {
  id: string;
  title: string;
  category: string;
  src: string;
  originalSrc: string;
  alt: string;
  imageAvailable: boolean;
}

interface TyreCategory {
  name: string;
  label: string;
  galleryCategory: string;
  sizes: string[];
}

interface GalleryGroup {
  category: string;
  folder: string;
  images: string[];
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

  // =========================
  // TYRE SIZES
  // =========================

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
      name: 'Mini Bus',
      label: 'Mini Bus Tyres',
      galleryCategory: 'Mini Bus Tyres',
      sizes: [
        '7-00-15',
        '7-00-16',
        '7-50-16',
        '8-25-16',
        '8-25-20',
        '9-00-20'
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
        '6-00-16',
        '12-4-28',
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

  // =========================
  // GALLERY IMAGES
  // =========================

  galleryGroups: GalleryGroup[] = [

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

    // {
    //   category: 'Mini Bus Tyres',
    //   folder: 'mini-bus',
    //   images: [
    //     // Add original Mini Bus image filenames
    //   ]
    // },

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
    // {
    //   category: 'Truck Tyres',
    //   folder: 'truck',
    //   images: [
    //     // Add original Truck image filenames
    //   ]
    // }

  ];

  // =========================
  // WHY CHOOSE SLS
  // =========================

  benefits = [

    'High-quality retreading process',

    'Workers with 20+ years of experience',

    'Experienced and skilled technicians',

    'Quality retreading materials',

    'Affordable and competitive pricing',

    'On-time service'

  ];

  // =========================
  // DEFAULT VALUES
  // =========================

  selectedCategory = this.tyreCategories[0];

  selectedGalleryCategory = 'All';

  selectedSize = '';

  selectedImage: GalleryImage | null = null;

  // =========================
  // GALLERY CATEGORIES
  // =========================

  galleryCategories = [

    'All',

    ...this.galleryGroups.map(
      group => group.category
    )

  ];

  // =========================
  // GENERATE GALLERY IMAGES
  // =========================

  galleryImages: GalleryImage[] =
    this.galleryGroups.flatMap(group =>

      group.images.map((image, index) => {

        const originalSrc =
          `images/gallery/${group.folder}/${image}`;

        // Automatically use optimized WebP image.

        const optimizedSrc = originalSrc.replace(
          /\.(jpeg|jpg|png)$/i,
          '.webp'
        );

        return {

          id: `${group.folder}-${index + 1}`,

          title: group.category,

          category: group.category,

          src: optimizedSrc,

          originalSrc: originalSrc,

          alt: `${group.category} photograph ${index + 1}`,

          imageAvailable: true

        };

      })

    );

  // =========================
  // DISPLAY ONE IMAGE
  // PER VEHICLE CATEGORY
  // =========================

  get filteredImages(): GalleryImage[] {

    const displayedCategories = new Set<string>();

    return this.galleryImages.filter(image => {

      // Ignore unavailable images.

      if (!image.imageAvailable) {
        return false;
      }

      // Filter selected category.

      if (
        this.selectedGalleryCategory !== 'All' &&
        image.category !== this.selectedGalleryCategory
      ) {
        return false;
      }

      // Display only one available image per category.

      if (displayedCategories.has(image.category)) {
        return false;
      }

      displayedCategories.add(image.category);

      return true;

    });

  }

  // =========================
  // SELECT TYRE CATEGORY
  // =========================

  selectCategory(
    category: TyreCategory,
    size: string = ''
  ): void {

    this.selectedCategory = category;

    this.selectedGalleryCategory =
      category.galleryCategory;

    this.selectedSize = size;

    this.enquiryService.selectTyre(
      category.name,
      size
    );

  }

  // =========================
  // ENQUIRY
  // =========================

  enquire(
    category: TyreCategory,
    size: string = ''
  ): void {

    this.selectCategory(category, size);

  }

  // =========================
  // FILTER GALLERY
  // =========================

  filterImages(category: string): void {

    this.selectedGalleryCategory = category;

  }

  // =========================
  // HANDLE MISSING IMAGES
  // =========================

  hideMissingImage(image: GalleryImage): void {

    // If WebP fails, try the original JPEG.

    if (image.src !== image.originalSrc) {

      image.src = image.originalSrc;

      return;

    }

    // If both formats fail, try the next
    // available photograph in the category.

    image.imageAvailable = false;

  }

  // =========================
  // OPEN IMAGE PREVIEW
  // =========================

  openImage(
    image: GalleryImage,
    dialog: HTMLDialogElement
  ): void {

    this.selectedImage = image;

    dialog.showModal();

  }

  // =========================
  // CLOSE IMAGE PREVIEW
  // =========================

  closeImage(dialog: HTMLDialogElement): void {

    dialog.close();

  }

  // =========================
  // CLOSE ON BACKDROP CLICK
  // =========================

  closeOnBackdrop(
    event: MouseEvent,
    dialog: HTMLDialogElement
  ): void {

    if (event.target === dialog) {

      dialog.close();

    }

  }

}