import { Component } from "@angular/core";
import { UserEditComponent } from "./pages/user-edit/user-edit-component/user-edit.component";
import { Routes } from "@angular/router";
import { UserListComponent } from "./pages/user-list/user-list-component/user-list.component";

const router: Routes = [
      { path: '', component: UserEditComponent },
      {path:'usersListe',component:UserListComponent}
];