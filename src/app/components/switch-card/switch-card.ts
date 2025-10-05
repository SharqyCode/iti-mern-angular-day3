import { CommonModule } from '@angular/common';
import { Component, Input
 } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-switch-card',
  imports: [CommonModule, FormsModule],
  templateUrl: './switch-card.html',
  styleUrl: './switch-card.css'
})
export class SwitchCard {
  @Input() messages: string[] = [];
  
}
