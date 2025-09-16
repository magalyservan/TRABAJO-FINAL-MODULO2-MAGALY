import { Component, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonModal, IonButtons, IonItem } from '@ionic/angular/standalone';
import { OverlayEventDetail } from '@ionic/core';
import { HeaderPage } from "src/app/header/header/header.page";
import { HeaderIosComponent } from 'src/app/header/header-ios/header-ios.component';
@Component({
  selector: 'app-modal',
  templateUrl: './modal.page.html',
  styleUrls: ['./modal.page.scss'],
  standalone: true,
  imports: [HeaderIosComponent,IonItem, IonButtons, IonModal, IonButton, IonContent,
    IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderPage]
})

export class ModalPage implements OnInit {
 isModalOpen = false;

@ViewChild(IonModal) modal!: IonModal;



  constructor() { }

  ngOnInit() {
  }
  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }
   

  message = 'This modal example uses triggers to automatically open a modal when the button is clicked.';
  name!: string;

  cancel() {
    this.modal.dismiss(null, 'cancel');
  }

  confirm() {
    this.modal.dismiss(this.name, 'confirm');
  }

  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === 'confirm') {
      this.message = `Hello, ${event.detail.data}!`;
    }
  }
}
