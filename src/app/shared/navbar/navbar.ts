import { Component } from '@angular/core';
import { inject } from '@angular/core';

import {
  LanguageService
} from '../../core/services/language.service';

import {
  TranslatePipe
} from '../../shared/pipes/translate.pipe'; 
@Component({
  imports: [ TranslatePipe],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {

    readonly languageService = inject(LanguageService);

  menuOpen: boolean = false;

toggleMenu(): void {
  this.menuOpen = !this.menuOpen;
}

closeMenu(): void {
  this.menuOpen = false;
}


}
