import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './component/login/login';
import { Register } from './component/register/register';
import { Main } from './component/main/main';
import { Body } from './component/body/body';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, Login, Register, Main, Body],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
