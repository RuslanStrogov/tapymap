import {Component, OnInit, Input, OnChanges} from '@angular/core';
//import { Observable } from 'rxjs/Observable';

import {Message} from '../models/message';
import {MessageService} from '../services/message.service';
import {EmitterService} from '../../../providers/emitter-service';

// Component decorator
@Component({
  selector: 'message-list',
  templateUrl: 'message-list.html',
})
// Component class
export class MessageListComponent implements OnInit, OnChanges {
    // Local properties
  messages: Message[];
  // Input properties
  @Input() listId: string;
  @Input() editId: string;

  // Constructor with injected service
  constructor(private messageService: MessageService) {
  }

  ngOnInit() {
    // Load messages
    this.loadMessages()
  }

  loadMessages() {
    // Get all messages
    this.messageService.getMessages()
      .subscribe(
        messages => {
          console.log(messages);
          this.messages = messages
        },
        err => {
          // Log errors if any
          console.log(err);
        });
  }

  ngOnChanges(changes: any) {
    // Listen to the 'list'emitted event so as populate the model
    // with the event payload
    EmitterService.get(this.listId).subscribe((messages: Message[]) => {
      this.loadMessages()
    });
  }

}
