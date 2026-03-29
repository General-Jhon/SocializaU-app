import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { ChatRoutingModule } from './chat-routing.module';
import { ChatPage } from './pages/chat.page';

@NgModule({
  declarations: [ChatPage],
  imports: [
    CommonModule,
    IonicModule,
    ChatRoutingModule
  ]
})
export class ChatModule {}
