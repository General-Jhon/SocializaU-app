import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'feed',
        loadChildren: () => import('../../features/feed/feed.module').then(m => m.FeedModule)
      },
      {
        path: 'chat',
        loadChildren: () => import('../../features/chat/chat.module').then(m => m.ChatModule)
      },
      {
        path: 'notifications',
        loadChildren: () => import('../../features/notifications/notifications.module').then(m => m.NotificationsModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('../../features/profile/profile.module').then(m => m.ProfileModule)
      },
      {
        path: '',
        redirectTo: 'feed',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsRoutingModule {}
