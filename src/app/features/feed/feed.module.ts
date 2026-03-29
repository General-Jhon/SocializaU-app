import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { FeedRoutingModule } from './feed-routing.module';
import { FeedPage } from './pages/feed.page';

@NgModule({
  declarations: [FeedPage],
  imports: [
    CommonModule,
    IonicModule,
    FeedRoutingModule
  ]
})
export class FeedModule {}
