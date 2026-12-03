import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import {
  errorClassName,
  getAuthErrorMessage,
  inputClassName,
  labelClassName,
  validateConfirmPassword,
  validateEmail,
  validateName,
  validateSignupPassword,
} from '../utils';

export type SignupValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type SignupFormProps = {
  onSignup?: (values: Omit<SignupValues, 'confirmPassword'>) => Promise<void>;
  onGoLogin?: () => void;
};

const SignUp = ({ onSignup, onGoLogin }: SignupFormProps) => {
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    } as SignupValues,
    onSubmit: async ({ value }) => {
      setMessage(null);
      try {
        const { confirmPassword: _confirmPassword, ...values } = value;
        await onSignup?.(values);
        setMessage({ text: 'Account created successfully.', isError: false });
      } catch (error) {
        setMessage({
          text: getAuthErrorMessage(error),
          isError: true,
        });
      }
    },
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-200 font-sans">
      <section aria-labelledby="signup-heading" className="w-96 rounded-lg bg-white p-10 text-center shadow-md transition-transform duration-200">
        <h1 className="text-3xl font-normal text-emerald-600">DeCom</h1>
        <h2 id="signup-heading" className="text-lg font-normal">Create your account</h2>

        <form
          id="signup-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
        >
          <form.Field
            name="name"
            validators={{
              onChange: ({ value }) => validateName(value),
            }}
          >
            {(field) => {
              const showError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
              return (
                <>
                  <label htmlFor="name" className={`mt-4 ${labelClassName}`}>
                    Name:
                  </label>
                  <input
                    type="text"
                    id="name"
                    name={field.name}
                    placeholder="Enter your Name"
                    autoComplete="name"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={showError}
                    aria-describedby={showError ? 'name-error' : undefined}
                    className={inputClassName}
                  />
                  <p id="name-error" className={errorClassName}>
                    {showError ? field.state.meta.errors.join(', ') : ''}
                  </p>
                </>
              );
            }}
          </form.Field>

          <form.Field
            name="email"
            validators={{
              onChange: ({ value }) => validateEmail(value),
            }}
          >
            {(field) => {
              const showError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
              return (
                <>
                  <label htmlFor="email" className={labelClassName}>
                    Email:
                  </label>
                  <input
                    type="email"
                    id="email"
                    name={field.name}
                    placeholder="Enter your Email"
                    autoComplete="email"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={showError}
                    aria-describedby={showError ? 'email-error' : undefined}
                    className={inputClassName}
                  />
                  <p id="email-error" className={errorClassName}>
                    {showError ? field.state.meta.errors.join(', ') : ''}
                  </p>
                </>
              );
            }}
          </form.Field>

          <form.Field
            name="password"
            validators={{
              onChange: ({ value }) => validateSignupPassword(value),
            }}
          >
            {(field) => {
              const showError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
              return (
                <>
                  <label htmlFor="password" className={labelClassName}>
                    Password:
                  </label>
                  <input
                    type="password"
                    id="password"
                    name={field.name}
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={showError}
                    aria-describedby={showError ? 'password-error' : undefined}
                    className={inputClassName}
                  />
                  <p id="password-error" className={errorClassName}>
                    {showError ? field.state.meta.errors.join(', ') : ''}
                  </p>
                </>
              );
            }}
          </form.Field>

          <form.Field
            name="confirmPassword"
            validators={{
              onChangeListenTo: ['password'],
              onChange: ({ value, fieldApi }) =>
                validateConfirmPassword(value, fieldApi.form.getFieldValue('password')),
            }}
          >
            {(field) => {
              const showError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
              return (
                <>
                  <label htmlFor="confirm-password" className={labelClassName}>
                    Confirm password:
                  </label>
                  <input
                    type="password"
                    id="confirm-password"
                    name="confirm-password"
                    placeholder="Re-enter your Password"
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={showError}
                    aria-describedby={showError ? 'confirm-password-error' : undefined}
                    className={inputClassName}
                  />
                  <p id="confirm-password-error" className={errorClassName}>
                    {showError ? field.state.meta.errors.join(', ') : ''}
                  </p>
                </>
              );
            }}
          </form.Field>

          <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting] as const}>
            {([canSubmit, isSubmitting]) => (
              <button
                type="submit"
                id="signup-btn"
                disabled={!canSubmit || isSubmitting}
                className="mx-auto block cursor-pointer rounded-md bg-emerald-600 px-6 py-3 text-white transition-colors duration-300 hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Signing up…' : 'Sign up'}
              </button>
            )}
          </form.Subscribe>
        </form>

        <p
          id="form-message"
          aria-live="polite"
          className={message?.isError ? 'mt-4 text-red-600' : 'mt-4 text-emerald-600'}
        >
          {message?.text}
        </p>

        <p className="mt-4">
          Already registered?
          <a
            href="#"
            id="go-login"
            onClick={(event) => {
              event.preventDefault();
              onGoLogin?.();
            }}
            className="text-blue-500 no-underline hover:underline"
          >
            Log in
          </a>
        </p>
      </section>
    </main>
  );
};

export default SignUp;