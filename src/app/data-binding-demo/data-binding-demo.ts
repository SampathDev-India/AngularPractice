import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-data-binding-demo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-binding-demo.html',
  styleUrl: './data-binding-demo.css'
})
export class DataBindingDemoComponent {

  // Interpolation & Property Binding
  title: string = 'Angular Data Binding Demo';
  imageUrl: string = 'https://angular.io/assets/images/logos/angular/angular.png';

  // Event Binding
  clickCount: number = 0;

  // Two-Way Binding
  userInput: string = '';

  incrementClick(): void {
    this.clickCount++;
  }

}
