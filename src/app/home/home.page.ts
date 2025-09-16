import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonList, IonLabel, IonItem } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { InfoPage } from '../info/info.page';
import {addIcons} from 'ionicons';
import {heart,calendarNumber, add, home, albums, star, card,volumeMedium, carOutline, gridOutline,close,reorderThree, arrowBack} from 'ionicons/icons';
import { IComponente } from '../models/componente.model';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonLabel, IonList, IonIcon, IonButton, IonHeader, IonToolbar, IonTitle, IonContent, RouterLink, InfoPage, IonItem, ],
})
export class HomePage {
  constructor() {

    addIcons({heart, add, home, albums, star, card, carOutline, gridOutline,close, reorderThree,arrowBack,volumeMedium,calendarNumber});
}  
 componentes : IComponente[] = [
    {
      icono: 'home',
      nombre: 'Action Sheet',
      ruta: '/action-sheet'
    },
    {
      icono: 'albums',
      nombre: 'Alert',
      ruta: '/alert'
    },
    {
      icono: 'star',
      nombre: 'Avatar',
      ruta: '/avatar'
    },
    {
      icono: "card",
      nombre: 'Card',
      ruta: '/card' },
    {
      icono: 'car-outline',
      nombre: 'Fab',
      ruta: '/fab'
    },
    { icono: "grid-outline",
      nombre: 'Grid',
      ruta: '/grid'
    },
    { icono: "add",
      nombre: 'Infinite Scroll',
      ruta: '/infinite-scroll'
    },
    { icono: "heart",
      nombre: 'List',
      ruta: '/list'
    },
    { icono: "close",
      nombre: 'Modal',
      ruta: '/modal'
    },
    { icono: "reorder-three",
      nombre: 'Reorder',
      ruta: '/reorder'
    },
    { icono: "home",
      nombre: 'Tabs',
      ruta: '/tabs'
    },
    { icono: "volume-medium",
      nombre: 'Range',
      ruta: '/range'
    },
     { icono: "calendar-number",
      nombre: 'Datetime',
      ruta: '/datetime'
    },
  ];
    
}
