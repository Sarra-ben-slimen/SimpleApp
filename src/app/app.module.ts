import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UserFormComponent } from './features/users/components/user-form/user-form/user-form.component';
import { UserListComponent } from './features/users/pages/user-list/user-list-component/user-list.component';
import { UserCreate } from './features/users/pages/user-create/user-create-component/user-create.component';
import { UserEditComponent } from './features/users/pages/user-edit/user-edit-component/user-edit.component';
import { UserDetailComponent } from './features/users/pages/user-detail/user-detail-component/user-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    UserFormComponent,
    UserListComponent,
    UserCreate,
    UserEditComponent,
    UserDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
