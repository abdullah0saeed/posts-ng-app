import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { secrets } from '../secrets';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly BackendUrl = secrets.BACKEND_URL;

  constructor(private http: HttpClient) {}

  getUserPosts() {
    return this.http.get(`${this.BackendUrl}/posts/me`);
  }

  getPost(id: string) {
    return this.http.get(`${this.BackendUrl}/posts/${id}`);
  }

  createPost(post: any) {
    return this.http.post(`${this.BackendUrl}/posts`, post);
  }

  updatePost(id: string, post: any) {
    return this.http.put(`${this.BackendUrl}/posts/${id}`, post);
  }

  deletePost(id: string) {
    return this.http.delete(`${this.BackendUrl}/posts/${id}`);
  }
}
