import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Project_3';


products = [{
  name:'Laptop', description: 'New Product', price: '$13000'
},

{
  name:'Phome', description: 'Newly Launched Mobiles', price: '$5000'
},

{
  name:'Tablet', description: 'Branded Tablets', price: '$10000'
},

{
  name:'Smartwatch', description: 'Long lasting battery', price: '$1000'
},

]



}
