import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    registerForm: FormGroup;
    error = '';
    success = '';
    loading = false;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.registerForm = this.fb.group({
            username: ['', Validators.required],
            password: ['', Validators.required],
            fullName: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            phone: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.registerForm.invalid) return;

        this.loading = true;
        this.authService.register(this.registerForm.value).subscribe({
            next: (response) => {
                if (response.token) {
                    // First user (Admin) auto-login
                    localStorage.setItem('auth_token', response.token);
                    localStorage.setItem('auth_user', JSON.stringify({
                        username: response.username,
                        role: response.role,
                        fullName: response.fullName
                    }));
                    this.router.navigate(['/dashboard']);
                } else {
                    this.success = 'Registration successful! Please wait for admin approval.';
                    this.loading = false;
                    this.registerForm.reset();
                }
            },
            error: (err) => {
                this.error = err.error || 'Registration failed';
                this.loading = false;
            }
        });
    }
}
