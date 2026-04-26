import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Menucomponent } from './menucomponent/menucomponent';

@Component({
  selector: 'mytag',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Header, Footer,Menucomponent]
})
export class Myapp 
{
   userName:string = "Vikas java";
   msg = signal('Hello Javahub !');//signal is used to create a reactive variable that can be updated and will automatically update the view when its value changes.
}
