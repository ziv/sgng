import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  template: `
    <h1>SGNG</h1>
    <p>
      Well, this is an example simple Sourcegraph client built with Angular and
      TypeScript. It demonstrates how to use the Sourcegraph Stream Client
      library to perform searches and display results in a user-friendly way.
      You can search for code, repositories, and more using the Sourcegraph API.
      <br/><br/>
      This application is open-source, so feel free to explore the code and
      contribute if you'd like!
    </p>
  `,
})
export default class About {

}
