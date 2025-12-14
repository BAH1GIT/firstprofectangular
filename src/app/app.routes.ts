import { Routes } from '@angular/router';
import { Article } from './article/article';
import { Apropos } from './apropos/apropos';

export const routes: Routes = [
    {
        path:"article",
        component:Article,
        title:"article"
    },
    {
         path:"apropos",
        component:Apropos,
        title:"apropos"
    }
];
