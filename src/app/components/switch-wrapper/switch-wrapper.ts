import { Component } from '@angular/core';
import { SwitchCard } from "../switch-card/switch-card";
import { SwitchForm } from '../switch-form/switch-form';

@Component({
  selector: 'app-switch-wrapper',
  imports: [SwitchCard, SwitchForm],
  templateUrl: './switch-wrapper.html',
  styleUrl: './switch-wrapper.css'
})
export class SwitchWrapper {
  messages: string[] = []
  onMessageReceived(msg: string[]) {
    this.messages = msg;
  }
}
