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

  selectedCategory = 'Bus Tyres';

  selectedImage: GalleryImage | null = null;

  galleryGroups = [
    {
      category: 'Bus Tyres',
      folder: 'bus',
      images: [
        'bus.jpeg',
        // 'bus2.jpeg',
        // 'bus3.jpeg',
        // 'bus4.jpeg',
      ]
    },
    {
      category: 'JCB Tyres',
      folder: 'jcb',
      images: [
        'jcb.jpeg',
        // 'jcb2.jpeg',
        // 'jcb3.jpeg',
        // 'jcb4.jpeg',
        // 'jcb5.jpeg',
        
      ]
    },
    {
      category: 'Agricultural Tyres',
      folder: 'agriculture',
      images: [
        'agi_1.jpeg',
        // 'agi_2.jpeg',
        // 'agi_3.jpeg'
      ]
    },
    {
      category: 'Mining Tyres',
      folder: 'mining',
      images: [
        'min.jpeg',
        // 'min2.jpeg',
        // 'min3.jpeg',
        // 'min4.jpeg'
      ]
    },
    {
      category: 'Heavy Duty Tyres',
      folder: 'heavy-duty',
      images: [
        'new1.jpeg',
        // 'hd_2.jpeg',
        // 'hd_3.jpeg'
      ]
    },
    {
      category: 'OTR  Tyres',
      folder: 'otr',
      images: [
        'otr.jpeg',
        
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

  const displayedCategories = new Set<string>();

  return this.galleryImages.filter(image => {

    if (!image.imageAvailable) {
      return false;
    }

    if (
      this.selectedGalleryCategory !== 'All' &&
      image.category !== this.selectedGalleryCategory
    ) {
      return false;
    }

    if (displayedCategories.has(image.category)) {
      return false;
    }

    displayedCategories.add(image.category);

    return true;

  });

}


  // get filteredImages(): GalleryImage[] {

  //   return this.galleryImages.filter(image =>

  //     image.imageAvailable &&

  //     (
  //       this.selectedCategory === 'All' ||
  //       image.category === this.selectedCategory
  //     )

  //   );

  // }

  filterImages(category: string): void {

    this.selectedCategory = category;

  }

  // hideMissingImage(image: GalleryImage): void {

  //   image.imageAvailable = false;

  // }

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
selectedGalleryCategory = 'All';

hideMissingImage(image: GalleryImage): void {

  // If WebP is missing, try the original JPEG image.

  if (/\.webp$/i.test(image.src)) {

    image.src = image.src.replace(
      /\.webp$/i,
      '.jpeg'
    );

    return;

  }

  // Hide only when both image formats fail.

  image.imageAvailable = false;

}
}