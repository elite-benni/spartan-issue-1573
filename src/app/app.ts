import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, required } from '@angular/forms/signals';
import { InputFieldComponent } from './input-field.component';

@Component({
	selector: 'app-root',
	imports: [InputFieldComponent, JsonPipe],
	template: `
		<h1>Angular signal-forms + signal id</h1>

		<app-input-field
			id="username"
			label="Username"
			placeholder="Enter your username"
			[formField]="loginForm.sAMAccountName"
		/>
		<app-input-field
			id="username"
			label="Password"
			type="password"
			placeholder="••••••••"
			[formField]="loginForm.password"
		/>

		<pre>model = {{ loginModel() | json }}</pre>
	`,
})
export class App {
	protected readonly usernameId = signal('username');
	protected readonly passwordId = signal('password');

	protected readonly loginModel = signal({ sAMAccountName: '', password: '' });
	protected readonly loginForm = form(this.loginModel, (path) => {
		required(path.sAMAccountName);
		required(path.password);
	});
}
:
