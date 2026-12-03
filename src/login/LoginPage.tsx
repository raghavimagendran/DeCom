import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import {
  errorClassName,
  getAuthErrorMessage,
  inputClassName,
  labelClassName,
  validateEmail,
  validateLoginPassword,
} from '../utils';

export type LoginValues = {
  email: string;
  password: string;
};

export type LoginFormProps = {
  onLogin?: (values: LoginValues) => Promise<void>;
  onGoSignup?: () => void;
};

const LoginForm = ({ onLogin, onGoSignup }: LoginFormProps) => {
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    } as LoginValues,
    onSubmit: async ({ value }) => {
      setMessage(null);
      try {
        await onLogin?.(value);
        setMessage({ text: 'Logged in successfully.', isError: false });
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
      <section aria-labelledby="login-heading" className="w-96 rounded-lg bg-white p-10 text-center shadow-md transition-transform duration-200">
        <h1 className="text-3xl font-normal text-emerald-600">DeCom</h1>
        <h2 id="login-heading" className="text-lg font-normal">Enter your login credentials</h2>

        <form
          id="login-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
        >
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
                  <label htmlFor={field.name} className={`mt-4 ${labelClassName}`}>
                    Email:
                  </label>
                  <input
                    type="email"
                    id={field.name}
                    name={field.name}
                    placeholder="Enter your Email"
                    autoComplete="email"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={showError}
                    aria-describedby={showError ? `${field.name}-error` : undefined}
                    className={inputClassName}
                  />
                  <p
                    id={`${field.name}-error`}
                    className={errorClassName}
                  >
                    {showError ? field.state.meta.errors.join(', ') : ''}
                  </p>
                </>
              );
            }}
          </form.Field>

          <form.Field
            name="password"
            validators={{
              onChange: ({ value }) => validateLoginPassword(value),
            }}
          >
            {(field) => {
              const showError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
              return (
                <>
                  <label htmlFor={field.name} className={labelClassName}>
                    Password:
                  </label>
                  <input
                    type="password"
                    id={field.name}
                    name={field.name}
                    placeholder="Enter your Password"
                    autoComplete="current-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={showError}
                    aria-describedby={showError ? `${field.name}-error` : undefined}
                    className={inputClassName}
                  />
                  <p
                    id={`${field.name}-error`}
                    className={errorClassName}
                  >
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
                id="login-btn"
                disabled={!canSubmit || isSubmitting}
                className="mx-auto block cursor-pointer rounded-md bg-emerald-600 px-6 py-3 text-white transition-colors duration-300 hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Submitting' : 'Submit'}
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
          Not registered?{' '}
          <a
            href="#"
            id="go-signup"
            onClick={(event) => {
              event.preventDefault();
              onGoSignup?.();
            }}
            className="text-blue-500 no-underline hover:underline"
          >
            Create an account
          </a>
        </p>
      </section>
    </main>
  );
};

export default LoginForm;