import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appPasswordMatch]',
  standalone: true,
  providers: [{ provide: NG_VALIDATORS, useExisting: PasswordMatchDirective, multi: true }],
})
export class PasswordMatchDirective implements Validator {
  // Get the name of the control to compare with
  @Input('appPasswordMatch') otherControlName: string = '';

  validate(control: AbstractControl): ValidationErrors | null {
    if (!control.parent) {
      return null;
    }

    const otherControl = control.parent.get(this.otherControlName);

    if (!otherControl) {
      return null;
    }

    if (otherControl.value !== control.value) {
      return { passwordMismatch: true };
    }

    return null;
  }
}
