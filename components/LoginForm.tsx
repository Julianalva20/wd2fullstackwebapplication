"use client";

/*
 * Yassine Ouzzi | December 4, 2026
 * This component shows the login and sign-up form.
 * It takes the email and password typed by the user and checks them with the Zod loginSchema.
 * It calls Supabase to log in or create an account, and shows any error from the server.
 * It outputs the form, or a "logged in" message with a link back to the movies once there is a session.
 */
import { useContext, useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "@/schemas/login";
import { supabase } from "@/lib/supabase";
import { AuthContext } from "@/components/AuthProvider";

const labelClass = "mb-1 block text-sm font-medium text-zinc-300";
const fieldClass =
  "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-white focus:border-blue-500 focus:outline-none";
const errorClass = "mt-1 text-sm text-rose-400";

const LoginForm = () => {
  const { session, isAdmin } = useContext(AuthContext);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Log in with an existing account
  const onLogIn: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signInWithPassword(data);

    if (error) {
      setServerError(error.message);
    }
  };

  // Create a new account (new accounts are regular users, not admins)
  const onSignUp: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signUp(data);

    if (error) {
      setServerError(error.message);
    }
  };

  if (session) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="mb-1 text-zinc-200">You are logged in as {session.user.email}.</p>
        <p className="mb-4 text-sm text-zinc-400">
          {isAdmin ? "Role: admin (you can add, edit and delete movies)." : "Role: user (view only)."}
        </p>
        <Link href="/" className="font-semibold text-blue-400 hover:underline">
          Back to the movies
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onLogIn)}
      className="rounded-xl border border-zinc-800 bg-zinc-900 p-6"
    >
      <div className="mb-4">
        <label className={labelClass}>Email</label>
        <input {...register("email")} className={fieldClass} />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div className="mb-4">
        <label className={labelClass}>Password</label>
        <input type="password" {...register("password")} className={fieldClass} />
        {errors.password && <p className={errorClass}>{errors.password.message}</p>}
      </div>

      <p className="mb-2 text-sm text-rose-400">{serverError}</p>

      <div className="mt-2 flex gap-3">
        <button
          type="submit"
          className="flex-1 cursor-pointer rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Log in
        </button>
        <button
          type="button"
          onClick={handleSubmit(onSignUp)}
          className="flex-1 cursor-pointer rounded-lg border border-zinc-600 px-4 py-2 font-semibold text-zinc-200 hover:bg-zinc-800"
        >
          Sign up
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
