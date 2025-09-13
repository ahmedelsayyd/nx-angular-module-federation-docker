import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '@angular-monorepo-nx-workspace/ui-components';
@Component({
  selector: 'app-nx-welcome',
  standalone: true,
  imports: [CardComponent],
  template: `
    <div class="font-mono">
      <div class="flex flex-wrap w-[200px]">
        <h1 class="text-5xl font-bold p-5  m-20  border-4 h-[70px]">account</h1>
      </div>

      <main
        class="max-w-xl md:max-w-2xl lg:max-w-6xl mx-auto py-xl px-md md:px-xl grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3"
      >
        <angular-tailwind-nx-card title="Angular" url="https://angular.io/">
          Angular is an application design framework and development platform
          for creating efficient and sophisticated single-page apps.
        </angular-tailwind-nx-card>

        <angular-tailwind-nx-card
          title="Tailwind CSS"
          url="https://tailwindcss.com/"
        >
          Tailwind CSS is a utility-first CSS framework packed with classes like
          flex, pt-4, text-center and rotate-90 that can be composed to build
          any design, directly in your markup.
        </angular-tailwind-nx-card>

        <angular-tailwind-nx-card title="Nx" url="https://nx.dev/">
          Nx is a smart, fast and extensible build system with first class
          monorepo support and powerful integrations.
        </angular-tailwind-nx-card>
      </main>
    </div>
  `,
  styleUrl: './entry.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class NxWelcomeComponent {}
