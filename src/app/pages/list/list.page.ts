import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Data } from '../../service/data';
import { IonHeader, IonToolbar, IonButtons, IonTab, IonAccordion, IonList, IonTitle, IonContent, IonCard, IonBackButton, IonItem, IonLabel, IonItemSliding, IonItemOptions, IonItemOption, IonIcon } from "@ionic/angular/standalone";
import { AsyncPipe } from '@angular/common';
import { addIcons } from 'ionicons';
import { heart, star, trash, pencil } from 'ionicons/icons';
import { HeaderPage } from "src/app/header/header/header.page";
import { HeaderIosComponent } from 'src/app/header/header-ios/header-ios.component';
@Component({
  selector: 'app-list',
  templateUrl: './list.page.html',
  styleUrls: ['./list.page.scss'],
  imports: [HeaderPage,HeaderIosComponent,IonIcon, IonItemOption, IonItemOptions, IonItemSliding, IonLabel,AsyncPipe , IonItem, IonBackButton, IonContent, IonTitle, IonList, IonHeader, IonTab, IonAccordion, IonCard, IonToolbar, IonButtons],
})
export class ListPage implements OnInit {
  usuarios!: Observable<any[]>; 

  constructor(private dataService: Data) {
    addIcons({ heart, star, trash, pencil });
  }

  ngOnInit() {
    this.usuarios = this.dataService.getUsers();
  }
}
