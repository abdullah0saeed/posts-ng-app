import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';
import { PostsService } from '../../_services/posts-service';

@Component({
  selector: 'app-post-create',
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule, // <-- Import for Reactive Forms
    LucideAngularModule,
  ],
  templateUrl: './post-create.html',
  styleUrl: './post-create.css',
})
export class PostCreate implements OnInit {
  createForm!: FormGroup;

  isLoading = false;
  error: string | null = null;

  protected readonly ArrowLeft = ArrowLeft;

  constructor(private fb: FormBuilder, private postService: PostsService, private router: Router) {}

  ngOnInit(): void {
    this.createForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      content: ['', [Validators.required, Validators.minLength(20)]],
    });
  }

  get f() {
    return this.createForm.controls;
  }

  onSubmit(): void {
    if (this.createForm.invalid) return;

    this.isLoading = true;
    this.error = null;

    this.postService.createPost(this.createForm.value).subscribe({
      next: (newPost) => {
        this.isLoading = false;
        this.router.navigate(['/posts']);
      },
      error: (err) => {
        this.isLoading = false;
        this.error = 'Failed to create the post. Please try again later.';
      },
    });
  }
}
