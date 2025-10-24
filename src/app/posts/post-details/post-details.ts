import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PostsService } from '../../_services/posts-service';
import {
  ArrowLeft,
  Calendar,
  Check,
  Edit,
  LucideAngularModule,
  Trash2,
  User,
  X,
} from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-post-details',
  imports: [LucideAngularModule, CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './post-details.html',
  styleUrl: './post-details.css',
})
export class PostDetails implements OnInit {
  protected readonly ArrowLeft = ArrowLeft;
  protected readonly Calendar = Calendar;
  protected readonly User = User;
  protected readonly Edit = Edit;
  protected readonly Trash2 = Trash2;
  protected readonly Check = Check;
  protected readonly X = X;

  id: string = '';
  post: any;
  isLoading = true;
  error: string | null = null;
  isEditing = false;

  editForm!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private postsService: PostsService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    if (!this.id) {
      this.isLoading = false;
      this.error = 'No post ID provided';
      return;
    }
    this.loadPost();
  }

  loadPost(): void {
    this.postsService.getPost(this.id).subscribe({
      next: (response: any) => {
        this.post = response.data;
        this.initializeForm();
        this.isLoading = false;
      },
      error: (error) => {
        this.error = 'Failed to load post. It may not exist or the server is down.';
        this.isLoading = false;
      },
    });
  }

  initializeForm(): void {
    this.editForm = this.fb.group({
      title: [this.post?.title, [Validators.required, Validators.minLength(3)]],
      content: [this.post?.content, [Validators.required, Validators.minLength(10)]],
    });
  }

  toggleEditMode(): void {
    this.isEditing = true;
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editForm.reset({
      title: this.post.title,
      content: this.post.content,
    });
  }

  onUpdate(): void {
    if (this.editForm.invalid) return;

    this.postsService.updatePost(this.id, this.editForm.value).subscribe({
      next: (updatedPost) => {
        this.post = { ...this.post, ...this.editForm.value };
        this.isEditing = false;
      },
      error: (err) => {
        this.error = 'Failed to update the post.';
        console.error(err);
      },
    });
  }

  onDelete(): void {
    if (confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      this.postsService.deletePost(this.id).subscribe({
        next: () => {
          this.router.navigate(['/posts']);
        },
        error: (err) => {
          this.error = 'Failed to delete the post.';
          console.error(err);
        },
      });
    }
  }
}
