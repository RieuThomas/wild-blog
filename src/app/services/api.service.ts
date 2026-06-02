import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Article } from '../models/article.models';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  http = inject(HttpClient)

  private apiUrl: string = "http://localhost:3000/articles"

  getArticles():Observable<Article[]> {
    return this.http.get<Article[]>(this.apiUrl)
  }

  getArticleById(id: number):Observable<Article> {
    return this.http.get<Article>(`${this.apiUrl}/${id}`)
  }
}
