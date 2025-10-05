import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-switch-form',
  imports: [FormsModule],
  templateUrl: './switch-form.html',
  styleUrl: './switch-form.css'
})
export class SwitchForm {
 message: string = "";
  messages: string[] = [];
  submitMsg(msg:string) {
    this.messages.push(msg)
    console.log(this.messages);
    this.sendMessages()
    
  }
  
  @Output() messageEvent = new EventEmitter<string[]>();
  sendMessages() {
    this.messageEvent.emit(this.messages);
  }

}
