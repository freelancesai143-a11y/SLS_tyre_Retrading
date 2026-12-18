import {
  Pipe,
  PipeTransform,
  inject
} from '@angular/core';

import {
  LanguageService
} from '../../core/services/language.service';

type TranslationKey = Parameters<LanguageService['translate']>[0];

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false
})
export class TranslatePipe implements PipeTransform {

  private languageService = inject(LanguageService);

  transform(key: TranslationKey): string {

    return this.languageService.translate(key);

  }

}