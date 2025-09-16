import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonReorderGroup, IonItem, IonLabel, IonReorder,ReorderEndCustomEvent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { HeaderPage } from "src/app/header/header/header.page";
import { addIcons } from 'ionicons';
import { pizza } from 'ionicons/icons';
import { HeaderIosComponent } from 'src/app/header/header-ios/header-ios.component';
@Component({
  selector: 'app-reorder',
  templateUrl: './reorder.page.html',
  styleUrls: ['./reorder.page.scss'],
  standalone: true,
  imports: [HeaderIosComponent,IonIcon, IonButton, IonReorder, IonLabel, IonItem, IonReorderGroup, IonList, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderPage]
})
export class ReorderPage implements OnInit {

  constructor() {
 
    addIcons({ pizza });
  }

  ngOnInit() {
  }
  handleReorderEnd(event: ReorderEndCustomEvent) {
   
    console.log('Dragged from index', event.detail.from, 'to', event.detail.to);

    event.detail.complete();
  }

//2do reorder
  public isDisabled = true;

  handleReorderEnd1(event: ReorderEndCustomEvent) {
   
    console.log('Dragged from index', event.detail.from, 'to', event.detail.to);

    
    event.detail.complete();
  }

  toggleReorder1() {
    this.isDisabled = !this.isDisabled;
  
}
//3er reorder
handleReorderEnd2(event: ReorderEndCustomEvent) {
    
    console.log('Dragged from index', event.detail.from, 'to', event.detail.to);

    event.detail.complete();
  }


}
