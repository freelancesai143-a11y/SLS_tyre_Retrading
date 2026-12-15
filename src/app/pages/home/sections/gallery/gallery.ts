import { Component } from '@angular/core';

interface GalleryImage {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  imageAvailable: boolean;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery {

  selectedCategory = 'All';

  selectedImage: GalleryImage | null = null;

  galleryGroups = [
    {
      category: 'Bus Tyres',
      folder: 'bus',
      images: [
        'bus.jpeg',
        'bus-02.webp',
        'bus-03.webp'
      ]
    },
    {
      category: 'Truck Tyres',
      folder: 'truck',
      images: [
        'truck-01.webp',
        'truck-02.webp'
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
        'mining-01.webp',
        'mining-02.webp'
      ]
    },
    {
      category: 'Heavy Duty Tyres',
      folder: 'heavy-duty',
      images: [
        'heavy-duty-01.webp',
        'heavy-duty-02.webp'
      ]
    },
    {
      category: 'OTR Tyres',
      folder: 'otr',
      images: [
        'otr-01.webp',
        'otr-02.webp'
      ]
    }
  ];

  categories = [
    'All',
    ...this.galleryGroups.map(group => group.category)
  ];

  galleryImages: GalleryImage[] = this.galleryGroups.flatMap(
    group => group.images.map((image, index) => ({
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
        this.selectedCategory === 'All' ||
        image.category === this.selectedCategory
      )

    );

  }

  filterImages(category: string): void {

    this.selectedCategory = category;

  }

  hideMissingImage(image: GalleryImage): void {

    image.imageAvailable = false;

  }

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