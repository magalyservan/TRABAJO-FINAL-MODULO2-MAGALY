import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRange } from '@ionic/angular/standalone';
import { HeaderPage } from "src/app/header/header/header.page";
import { HeaderIosComponent } from 'src/app/header/header-ios/header-ios.component';
@Component({
  selector: 'app-range',
  templateUrl: './range.page.html',
  styleUrls: ['./range.page.scss'],
  standalone: true,
  imports: [HeaderIosComponent, IonRange, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderPage]
})
export class RangePage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
