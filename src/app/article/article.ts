import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-article',
  imports: [FormsModule],
  templateUrl: './article.html',
  styleUrl: './article.css',
})
export class Article {
nom:string='tele';
stock:number=10;
commentaire:string='teste article'
photo:string="images/pc.png"
dimunierStock() {
  if(this.stock>0){
  this.stock=this.stock-1;

}
}
}
