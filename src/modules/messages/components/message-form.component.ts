import {Component, Input, OnChanges} from '@angular/core';
//import { NgForm }    from '@angular/forms';
import {Observable} from 'rxjs/Rx';

import {MessageService} from '../services/message.service';
import {EmitterService} from '../../../providers/emitter-service';
import {Message} from '../models/message'

// Component decorator
@Component({
  selector: 'message-form',
  templateUrl: 'message-form.html',
  providers: [MessageService]
})
// Component class
export class MessageFormComponent implements OnChanges {
  // Constructor with injected service
  constructor(private messageService: MessageService) {
  }

  // Local properties
  private model = new Message(new Date(), '', '', '', '', '', '', '');
  private editing = false;

  // Input properties
  @Input() editId: string;
  @Input() listId: string;

  submitMessage() {
    let messageOperation: Observable<Message[]>;
    if (!this.editing) {
      messageOperation = this.messageService.addMessage(this.model)
    } else {
      messageOperation = this.messageService.updateMessage(this.model)
    }

    // Subscribe to observable
    messageOperation.subscribe(
      messages => {
        EmitterService.get(this.listId).emit(messages);
        // Empty model
        this.model = new Message(new Date(), '', '', '', '', '', '', '');
        // Switch editing status
        if (this.editing) this.editing = !this.editing;
      },
      err => {
        console.log(err);
      });
  }

  ngOnChanges() {
    // Listen to the 'edit'emitted event so as populate the model
    // with the event payload
    EmitterService.get(this.editId).subscribe((message: Message) => {
      this.model = message
      this.editing = true;
    });
  }
}
