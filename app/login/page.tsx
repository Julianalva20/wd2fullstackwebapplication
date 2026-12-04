/*
 * Yassine Ouzzi | December 4, 2026
 * This page is the /login route of the IMR Movies site.
 * It takes no inputs of its own; the form collects the email and password.
 * It simply places the LoginForm component inside a centred container.
 * It outputs a heading and the login / sign-up form.
 */
import LoginForm from "@/components/LoginForm";

const LoginPage = () => {
  return (
    <main className="mx-auto w-full max-w-md p-6">
      <h1 className="mb-4 text-2xl font-bold text-white">Log in or sign up</h1>
      <LoginForm />
    </main>
  );
};

export default LoginPage;
