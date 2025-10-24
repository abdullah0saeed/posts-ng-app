import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Compass, Home } from 'lucide-angular';

@Component({
  selector: 'app-not-found',
  imports: [LucideAngularModule, RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {
  protected readonly Compass = Compass;
  protected readonly Home = Home;
}
