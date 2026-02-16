import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QrCodeComponent } from './components/qr-code/qr-code.component';

@Component({
  selector: 'app-root',
  imports: [ QrCodeComponent ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('qr-code');
}
