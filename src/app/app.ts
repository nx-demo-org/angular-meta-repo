import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { examplePublishableLibrary, toTitleCase, truncate, slugify } from '@nx-demo-org/example-javascript-library';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal(toTitleCase(examplePublishableLibrary()));
  protected readonly subtitle = signal(toTitleCase('congratulations! your app is running'));
  protected readonly slug = signal(slugify(examplePublishableLibrary()));
  protected readonly truncatedTitle = computed(() => truncate(this.title(), 20));
}
