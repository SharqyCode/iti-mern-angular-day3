import { Component, input, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SwitchCard } from './components/switch-card/switch-card';
import { FormsModule } from '@angular/forms';
import { SwitchWrapper } from "./components/switch-wrapper/switch-wrapper";
import { ProductDashboard } from "./components/product-dashboard/product-dashboard";

@Component({
  selector: 'app-root',
  imports: [SwitchWrapper, ProductDashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
}
