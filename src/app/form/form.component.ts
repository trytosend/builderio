import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTextareaAutosize } from '@angular/material/input';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatTextareaAutosize
  ],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss'
})
export class FormComponent implements OnInit {
  form!: FormGroup;

  genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' }
  ];

  years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);

  categoryOptions = [
    { value: 'tech', label: 'Technology' },
    { value: 'business', label: 'Business' },
    { value: 'creative', label: 'Creative' },
    { value: 'other', label: 'Other' }
  ];

  subcategoryOptions: { [key: string]: { value: string; label: string }[] } = {
    tech: [
      { value: 'software', label: 'Software' },
      { value: 'hardware', label: 'Hardware' },
      { value: 'ai', label: 'Artificial Intelligence' }
    ],
    business: [
      { value: 'finance', label: 'Finance' },
      { value: 'marketing', label: 'Marketing' },
      { value: 'hr', label: 'Human Resources' }
    ],
    creative: [
      { value: 'design', label: 'Design' },
      { value: 'writing', label: 'Writing' },
      { value: 'art', label: 'Art' }
    ],
    other: [
      { value: 'misc', label: 'Miscellaneous' }
    ]
  };

  currentSubcategories: { value: string; label: string }[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      about: ['', [Validators.required, Validators.minLength(10)]],
      gender: ['', Validators.required],
      yearOfBirth: ['', Validators.required],
      category: ['', Validators.required],
      subcategory: ['', Validators.required]
    });

    this.form.get('category')?.valueChanges.subscribe((category) => {
      this.currentSubcategories = this.subcategoryOptions[category] || [];
      this.form.get('subcategory')?.reset();
    });
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Form Value:', this.form.value);
      alert('Form submitted successfully!');
    }
  }

  resetForm() {
    this.form.reset();
    this.currentSubcategories = [];
  }
}
