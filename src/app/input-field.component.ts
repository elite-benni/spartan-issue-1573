import { Component, input } from '@angular/core';
import { Field, FormField } from '@angular/forms/signals';

// Reusable field: the `id` is passed in as a signal-backed input and used for
// both the label's `for` and the input's `id`.
@Component({
	selector: 'app-input-field',
	imports: [FormField],
	template: `
		<div class="field">
			@if (label()) {
				<label [for]="id()">{{ label() }}</label>
			}
			<input
				[id]="id()"
				[type]="type()"
				[placeholder]="placeholder() ?? ''"
				[formField]="field()"
			/>
			@if (field()().touched() && field()().invalid()) {
				<ul class="errors">
					@for (error of field()().errors(); track error) {
						<li>{{ error.message ?? error.kind }}</li>
					}
				</ul>
			}
		</div>
	`,
})
export class InputFieldComponent {
	public readonly label = input<string>();
	public readonly placeholder = input<string>();
	public readonly id = input.required<string>();
	public readonly type = input('text');

	/* eslint-disable-next-line @angular-eslint/no-input-rename */
	public readonly field = input.required<Field<string>>({ alias: 'formField' });
}
