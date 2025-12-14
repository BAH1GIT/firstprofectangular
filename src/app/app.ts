import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Article } from "./article/article";
import { Produit } from "./produit/produit";
import { Apropos } from "./apropos/apropos";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Article, Produit, Apropos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('firstProjectAngular');
}
