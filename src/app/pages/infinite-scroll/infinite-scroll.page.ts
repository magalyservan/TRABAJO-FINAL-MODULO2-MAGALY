import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonInfiniteScroll, IonInfiniteScrollContent } from '@ionic/angular/standalone';
import { HeaderPage } from "src/app/header/header/header.page";
import { HeaderIosComponent } from 'src/app/header/header-ios/header-ios.component';


@Component({
  selector: 'app-infinite-scroll',
  templateUrl: './infinite-scroll.page.html',
  styleUrls: ['./infinite-scroll.page.scss'],
  standalone: true,
  imports: [HeaderPage,HeaderIosComponent,IonInfiniteScrollContent, IonInfiniteScroll, IonCardContent, IonCardTitle, IonCardSubtitle, IonCardHeader, IonCard, IonCol, IonRow, IonGrid, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class InfiniteScrollPage implements OnInit {
   items: string[] = [];
  constructor() { 
     this.loadInitial();
  }
  loadInitial() {
    for (let i = 1; i <= 10; i++) {
      this.items.push('Heroe ' + i);
    }
  }
    loadData(event: any) {
    setTimeout(() => {
      const start = this.items.length + 1;
      const end = this.items.length + 10;

      for (let i = start; i <= end; i++) {
        this.items.push('Heroe ' + i);
      }

      event.target.complete();

      
      if (this.items.length >= 50) {
        event.target.disabled = true;
      }
    }, 1000);
  }
  ngOnInit() {
  }

}
