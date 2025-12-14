import { Component } from '@angular/core';
import { Inew } from '../../interface/inew.interface';
import { news } from '../../db/noticias.db';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent {
  arrayNews: Inew[] = news

cargarContenido(): string{
  let html = ""
  for (let thenew of this.arrayNews) {
    html += `<article class="new">
                <figure>
                    <img src="${thenew.imagen}" 
                    alt="${thenew.title}">
                </figure>
                <h3>${thenew.title}</h3>
                <div>
                    ${thenew.body}
                </div>
                <p>
                    Autor: Arantxa
                </p>
                <p>
                     ${thenew.date}
                </p>
            </article>`
  }
  return html
}

}
