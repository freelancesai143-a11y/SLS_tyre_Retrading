import {
  Injectable,
  signal,
  inject,
  afterNextRender,
  PLATFORM_ID
} from '@angular/core';

import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

import { EN } from '../translations/en';

import type {
  TranslationKey,
  TranslationDictionary
} from '../translations/en';

import { TE } from '../translations/te';
import { HI } from '../translations/hi';

export type Language = 'en' | 'te' | 'hi';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  private document = inject(DOCUMENT);

  private platformId = inject(PLATFORM_ID);

  private readonly storageKey = 'sls-language';

  // DEFAULT LANGUAGE: ENGLISH

  private readonly selectedLanguage =
    signal<Language>('en');

  readonly currentLanguage =
    this.selectedLanguage.asReadonly();

  // AVAILABLE LANGUAGES

  readonly languages = [
    {
      code: 'en',
      label: 'English'
    },
    {
      code: 'te',
      label: 'తెలుగు'
    },
    {
      code: 'hi',
      label: 'हिन्दी'
    }
  ];

  // TRANSLATION DICTIONARY

  private readonly translations:
    Record<Language, TranslationDictionary> = {

      en: EN,

      te: TE,

      hi: HI

    };

  constructor() {

    // RESTORE LANGUAGE AFTER BROWSER RENDERING

    afterNextRender(() => {

      try {

        const savedLanguage =
          this.document.defaultView?.localStorage
            .getItem(this.storageKey);

        if (
          savedLanguage &&
          this.isValidLanguage(savedLanguage)
        ) {

          this.setLanguage(savedLanguage);

        }

      } catch {

        // English remains the default if
        // storage is unavailable.

      }

    });

  }

  // VALIDATE LANGUAGE

  private isValidLanguage(
    language: string
  ): language is Language {

    return (
      language === 'en' ||
      language === 'te' ||
      language === 'hi'
    );

  }

  // CHANGE LANGUAGE

  setLanguage(language: string): void {

    if (!this.isValidLanguage(language)) {

      return;

    }

    this.selectedLanguage.set(language);

    if (isPlatformBrowser(this.platformId)) {

      this.document.documentElement.lang = language;

      try {

        this.document.defaultView?.localStorage
          .setItem(this.storageKey, language);

      } catch {

        // Language switching still works
        // when localStorage is unavailable.

      }

    }

  }

  // GET TRANSLATED TEXT

  translate(key: TranslationKey): string {

    const language = this.currentLanguage();

    return (
      this.translations[language][key] ??
      EN[key] ??
      key
    );

  }

}