import { Component, inject, OnInit, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-profile-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile-form.component.html'
})
export class ProfileFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  user = input.required<User>();
  updateProfile = output<Partial<User> & { password?: string }>();
  deleteAccount = output<void>();

  profileForm!: FormGroup;
  isEditing = false;
  showPasswordFields = false;
  successMessage = '';

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    const u = this.user();
    this.profileForm = this.fb.group({
      firstName: [u.firstName, [Validators.required, Validators.minLength(2)]],
      lastName: [u.lastName, [Validators.required, Validators.minLength(2)]],
      email: [u.email, [Validators.required, Validators.email]],
      password: [''],
      confirmPassword: ['']
    });
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    this.successMessage = '';
    if (!this.isEditing) {
      this.initForm();
      this.showPasswordFields = false;
    }
  }

  togglePasswordFields(): void {
    this.showPasswordFields = !this.showPasswordFields;
    if (!this.showPasswordFields) {
      this.profileForm.get('password')?.setValue('');
      this.profileForm.get('confirmPassword')?.setValue('');
    }
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const formValue = this.profileForm.value;

    // Vérifier la correspondance des mots de passe si changement
    if (this.showPasswordFields && formValue.password) {
      if (formValue.password !== formValue.confirmPassword) {
        return;
      }
    }

    const updateData: Partial<User> & { password?: string } = {
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      email: formValue.email
    };

    if (this.showPasswordFields && formValue.password) {
      updateData.password = formValue.password;
    }

    this.updateProfile.emit(updateData);
  }

  onDelete(): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
      this.deleteAccount.emit();
    }
  }
}
