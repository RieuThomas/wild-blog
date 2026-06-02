import { Component, inject } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Article } from '../../models/article.models';
import { Observable } from 'rxjs';
import { ArticleThumbnail } from '../../article-thumbnail/article-thumbnail.component';
import { AsyncPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-article-page',
  standalone: true,
  imports: [ArticleThumbnail, AsyncPipe],
  templateUrl: './article-page.component.html',
  styleUrl: './article-page.component.scss',
})
export class ArticlePage {
  private route = inject(ActivatedRoute)
  private apiService = inject(ApiService)
  
  article$!:Observable<Article>
  articleId!: number
  
  ngOnInit() {
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.articleId = Number(params.get('id'));
      this.article$ = this.apiService.getArticleById(this.articleId)
    });

  }
}
