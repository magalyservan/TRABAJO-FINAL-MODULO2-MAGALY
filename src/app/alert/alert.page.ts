import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActionSheetController,AlertController, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonAlert, IonActionSheet, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trash, shareSocial, close } from 'ionicons/icons';
@Component({
  selector: 'app-alert',
  templateUrl: './alert.page.html',
  styleUrls: ['./alert.page.scss'],
  standalone: true,
  imports: [IonBackButton, IonButtons, IonAlert, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonActionSheet]
})
export class AlertPage implements OnInit {

  constructor(private alertController: AlertController,
    private actionSheetCtrl: ActionSheetController
  ) { 
    addIcons({
      'trash': trash,
      'share-social': shareSocial,
      'close': close
    });
  }

  ngOnInit() {
  }

  
   public alertInputs : any = [
    {
      placeholder: 'Name',
    },
    {
      placeholder: 'Nickname (max 8 characters)',
      attributes: {
        maxlength: 8,
      },
    },
    {
      type: 'number',
      placeholder: 'Age',
      min: 1,
      max: 100,
    },
    {
      type: 'textarea',
      placeholder: 'A little about yourself',
    },
  ];

  public alertButtons = [
    {
      text: 'Cancel',
      role: 'cancel',
      handler: () => {
        console.log('Alert canceled');
      },
    },
    {
      text: 'OK',
      role: 'confirm',
      handler: () => {
        console.log('Alert confirmed');
      },
    },
  ];

  async alertaform(){
    const alert = await this.alertController.create({
      header: 'Login',
      inputs: this.alertInputs, 
      buttons: this.alertButtons,
      });
      await alert.present(); 
  }

   public actionSheetButtons = [
    {
      text: 'Delete',
      icon: 'trash',
      role: 'destructive',
      data: {
        action: 'delete',
      },
    },
    {
      text: 'Share',
      data: {
        action: 'share',
      },
    },
    {
      text: 'Cancel',
      role: 'cancel',
      data: {
        action: 'cancel',
      },
    },
  ];
  async abrirActionSheet() {
  const actionSheet = await this.actionSheetCtrl.create({
    header: 'Actions',
    buttons: this.actionSheetButtons
  });
  await actionSheet.present();
}
}
