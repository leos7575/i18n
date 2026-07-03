import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonChip,
  IonBadge,
} from '@ionic/angular/standalone';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonChip,
    IonBadge,
    TranslatePipe,
  ],
})
export class HomePage {
  selectedLanguage = 'es';

  languages = [
    { code: 'es', name: 'HOME.SPANISH' },
    { code: 'en', name: 'HOME.ENGLISH' },
  ];

  features = [
    {
      number: '01',
      title: 'HOME.FEATURES.JSON_TITLE',
      description: 'HOME.FEATURES.JSON_DESCRIPTION',
    },
    {
      number: '02',
      title: 'HOME.FEATURES.REALTIME_TITLE',
      description: 'HOME.FEATURES.REALTIME_DESCRIPTION',
    },
    {
      number: '03',
      title: 'HOME.FEATURES.STANDALONE_TITLE',
      description: 'HOME.FEATURES.STANDALONE_DESCRIPTION',
    },
  ];

  stats = [
    { value: '2', label: 'HOME.STATS.LANGUAGES' },
    { value: '100%', label: 'HOME.STATS.DYNAMIC' },
    { value: '0', label: 'HOME.STATS.HARDCODED' },
  ];

  constructor(private translate: TranslateService) {
    this.translate.addLangs(['es', 'en']);
    this.translate.setFallbackLang('es');
    this.translate.use(this.selectedLanguage);
  }

  changeLanguage(event: CustomEvent) {
    const language = event.detail.value;
    this.selectedLanguage = language;
    this.translate.use(language);
  }
}