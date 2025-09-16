import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonAvatar, IonChip, IonLabel, IonList, IonItem } from '@ionic/angular/standalone';
import { HeaderPage } from "src/app/header/header/header.page";
import { HeaderIosComponent } from '../../header/header-ios/header-ios.component';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.page.html',
  styleUrls: ['./avatar.page.scss'],
  standalone: true,
  imports: [IonItem, IonList, IonLabel, IonChip, IonAvatar, IonBackButton, IonButtons, 
    HeaderIosComponent,IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderPage]
})
export class AvatarPage implements OnInit {
  constructor() { }

  ngOnInit() {
  }

}
