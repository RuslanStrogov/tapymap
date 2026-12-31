import {Component, Input} from '@angular/core';
import {Message} from '../models/message'
import {EmitterService} from '../../../providers/emitter-service';
import {MessageService} from '../services/message.service';

// Component decorator
@Component({
  selector: 'message-box',
  templateUrl: 'message-box.html'
  // No providers here because they are passed down from the parent component
})
// Component class
export class MessageBoxComponent {
  // Constructor
  constructor(
    private messageService: MessageService
  ) {}

  // Define input properties
  @Input() message: Message;
  @Input() listId: string;
  @Input() editId: string;

  editMessage() {
    // Emit edit event
    EmitterService.get(this.editId).emit(this.message);
  }

  deleteMessage(id: string) {
    // Call removeMessage() from MessageService to delete message
    this.messageService.removeMessage(id).subscribe(
      messages => {
        // Emit list event
        EmitterService.get(this.listId).emit(messages);
      },
      err => {
        // Log errors if any
        console.log(err);
      });
  }
}
