import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonList, IonItem, IonFab, IonIcon, IonFabButton, IonFabList } from '@ionic/angular/standalone';
import { add, create, trash, share} from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { HeaderIosComponent } from 'src/app/header/header-ios/header-ios.component';
import { HeaderPage } from "src/app/header/header/header.page";
@Component({
  selector: 'app-fab',
  templateUrl: './fab.page.html',
  styleUrls: ['./fab.page.scss'],
  standalone: true,
  imports: [HeaderPage,HeaderIosComponent, IonFabList, IonFabButton, IonIcon, IonFab, IonItem, IonList, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderPage]
})
export class FabPage implements OnInit {
  title : string = "Floating Action Button";
  countries: string[] = ['Argentina', 'Brasil', 'Colombia', 'Chile', 'Uruguay', 'Paraguay', 'Peru', 'Ecuador', 'Venezuela', 'Bolivia', 'Guyana', 'Surinam', 'Francia Guyana', 'Islas Malvinas', 'Estados Unidos', 'España', 'Italia', 'Alemania', 'Francia', 'Portugal', 'Inglaterra', 'Gales', 'Escocia', 'Irlanda', 'Suiza', 'Austria', 'Polonia', 'Hungría', 'Rumania', 'Bulgaria', 'Grecia', 'Turquía', 'Chipre', 'Armenia', 'Georgia', 'Azerbaiyán'];

  constructor() { 
     addIcons({ add, share, create, trash });
  }
  
  ngOnInit() {
  }

}
