import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { NotificationsRoutingModule } from './notifications-routing.module';
import { NotificationsPage } from './pages/notifications.page';

@NgModule({
  declarations: [NotificationsPage],
  imports: [
    CommonModule,
    IonicModule,
    NotificationsRoutingModule
  ]
})
export class NotificationsModule {}
