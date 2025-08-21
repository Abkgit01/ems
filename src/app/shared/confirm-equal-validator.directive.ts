import { Validator, AbstractControl, NG_VALIDATORS } from '@angular/forms';
import { Directive, forwardRef } from '@angular/core';

@Directive({
    selector: '[appConfirmEqualValidator]',
    providers: [{
        provide: NG_VALIDATORS,
        useExisting: forwardRef(() => ConfirmEqualValidatorDirective),
        multi: true
    }]
})
export class ConfirmEqualValidatorDirective implements Validator {
    validate(passwordGroup: AbstractControl): { [key: string]: any } | null {
        const passwordField = passwordGroup?.get('password');
        const confirmPasswordField = passwordGroup?.get('confirmPassword');

        console.log('Validator called with:', {
            password: passwordField?.value,
            confirmPassword: confirmPasswordField?.value,
            groupValue: passwordGroup.value
        });
        if (passwordField && confirmPasswordField && passwordField?.value !== confirmPasswordField?.value) {
            console.log('Validation result: passwords do not match');

            return { 'notEqual': true };
        }
        console.log('Validation result: valid');

        return null;
    }
}
