import { NgStyle, NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-apropos',
  imports: [FormsModule, NgStyle, NgClass],
  templateUrl: './apropos.html',
  styleUrl: './apropos.css',
})
export class Apropos {
photos=signal('images/imageFruit3.jpg')
compteur:string='Compteur'
compt=signal(0);
AlertStock=signal(false);
add(){
 if( this.compt()<10){
  this.compt.set(this.compt()+1)
 }
  this.AlertStock.set(false)

}
reset(){
  if(this.compt()>0){
    this.compt.set(this.compt()-1)
  }else{
  this.AlertStock.set(true)
  }
}
changeColor(){
  if(this.compt()==0){
    return'orange'
  }else if(this.compt()==10){
    return'rouge'
  }else{
    return'bleue'
  }
}
}
