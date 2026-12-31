import { NgModule }       from '@angular/core';
import { BrowserModule }  from '@angular/platform-browser';
import { FormsModule }    from '@angular/forms';
import { HttpModule, JsonpModule } from '@angular/http';

import { MessageBoxComponent } from './components/message-box.component';
import { MessageListComponent } from './components/message-list.component';
import { MessageFormComponent } from './components/message-form.component';
import { MessageComponent } from './components/index';

import { MessageService } from './services/message.service';

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    HttpModule,
    JsonpModule,

  ],
  declarations: [
    MessageBoxComponent,
    MessageFormComponent,
    MessageListComponent,
    MessageComponent
  ],

  providers: [
    MessageService
  ],

  exports:[
    MessageBoxComponent,
    MessageFormComponent,
    MessageListComponent,
    MessageComponent
  ]

})
export class MessageModule {
}
