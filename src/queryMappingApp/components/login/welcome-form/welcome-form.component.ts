import { CommonModule } from '@angular/common';
import { Component, NgModule, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoginFormModule } from '../login-form/login-form.component';

@Component({
  selector: 'welcome-form',
  templateUrl: './welcome-form.component.html',
})
export class WelcomeFormComponent implements OnInit {
  userId: string | null = null;
  matchedUserId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.userId = params['userId'];
      // Replace '123' with the actual userId received from the link
      if (this.userId === '123') {
        this.matchedUserId = this.userId;
      }
    });
  }
}
@NgModule({
    imports: [
      CommonModule,
      LoginFormModule,
    ],
    providers: [],
    exports: [WelcomeFormComponent],
    declarations: [WelcomeFormComponent],
  })
  export class WelcomeFormsModule { }





