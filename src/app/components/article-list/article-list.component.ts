import { Component, inject, OnInit } from '@angular/core';
import { Article } from '../../models/article.models';
import { ArticleThumbnail } from '../../article-thumbnail/article-thumbnail.component';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-article-list',
  standalone: true,
  imports: [ArticleThumbnail, AsyncPipe],
  templateUrl: './article-list.component.html',
  styleUrl: './article-list.component.scss',
})
export class ArticleList implements OnInit {

private apiService = inject(ApiService)

articles$!: Observable<Article[]>

ngOnInit(): void {
  this.articles$ = this.apiService.getArticles()
}
}
