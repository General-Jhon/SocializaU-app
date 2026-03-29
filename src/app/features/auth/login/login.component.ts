import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false
})
export class LoginComponent implements OnInit {
  formlogin!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {
    this.formlogin = this.fb.group({
      user: [''],
      pass: ['']
    });
  }

  iniciarSesion() {
    console.log('DATOS DEL FORM');
    console.log(this.formlogin.value);
    void this.router.navigateByUrl('/pages/feed');
  }
}
