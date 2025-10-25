import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  
})
export class LoginComponent {
loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  constructor(private authService: AuthService) {}

  onSubmit() {
    const { email, password } = this.loginForm.value;
    if (this.loginForm.valid) {
      this.authService.login(email!, password!).subscribe(users => {
        if (users.length > 0) {
          alert('Login successful!');
        } else {
          alert('Invalid credentials');
        }
      });
    }
  }
}
