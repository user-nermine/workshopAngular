import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { ListSuggestionComponent } from './core/list-suggestion/list-suggestion.component';

@NgModule({
  declarations: [
    AppComponent // ❗ ONLY non-standalone components here
  ],
  imports: [
    BrowserModule,
    FormsModule,

    // ✅ Standalone components go here
    HeaderComponent,
    FooterComponent,
    ListSuggestionComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
