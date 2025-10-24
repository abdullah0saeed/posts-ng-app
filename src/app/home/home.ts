import { Component, OnInit } from '@angular/core';
import { PostsService } from '../_services/posts-service';
import { PostCard } from '../posts/post-card/post-card';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Plus } from 'lucide-angular';

@Component({
  selector: 'app-home',
  imports: [PostCard, RouterLink, LucideAngularModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  protected readonly Plus = Plus;

  userPosts: any;

  constructor(private postsService: PostsService) {}

  ngOnInit() {
    this.postsService.getUserPosts().subscribe({
      next: (response: any) => {
        this.userPosts = response.data;
      },
      error: (error) => alert(error.error.message),
    });
  }
}
