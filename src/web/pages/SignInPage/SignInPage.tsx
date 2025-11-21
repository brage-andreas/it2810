import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { z } from "zod";
import { ErrorMessage, Field, Label } from "../../components/catalyst-ui/Fieldset.tsx";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { Input } from "../../components/catalyst-ui/Input.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { useSession } from "../../session/use-session.ts";

const formSchema = z.object({
  password: z.string().min(1, "Password is required"),
  username: z.string().trim().min(1, "Username is required"),
});

type FormResult = z.output<typeof formSchema>;

export default function SignInPage() {
  const session = useSession();
  const navigate = useNavigate();

  const form = useForm<FormResult>({
    mode: "onBlur",
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (session.status === "authenticated") {
      void navigate("/");
    }
  }, [session.status, navigate]);

  const onSubmit = async (data: FormResult) => {
    try {
      await session.login(data.username, data.password);
    } catch {
      form.setError("password", {
        message: "Could not log in. Double-check that your username and password is correct.",
      });
    }
  };

  return (
    <main className="flex grow items-center justify-center">
      <section className="max-w-md w-full p-10 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-8 items-center">
        <Heading>Sign in to RAYS</Heading>
        {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
        <form className="flex flex-col w-full gap-4 max-w-sm" onSubmit={form.handleSubmit(onSubmit)}>
          <Field>
            <Label>Username</Label>
            <Input
              aria-required="true"
              autoComplete="username"
              className="backdrop-blur-md"
              type="text"
              {...form.register("username")}
            />
            <ErrorMessage role="alert">{form.formState.errors.username?.message}</ErrorMessage>
          </Field>
          <Field>
            <Label>Password</Label>
            <Input
              aria-required="true"
              autoComplete="current-password"
              className="backdrop-blur-md"
              type="password"
              {...form.register("password")}
            />
            <ErrorMessage role="alert">{form.formState.errors.password?.message}</ErrorMessage>
          </Field>
          <Button color="violet" type="submit">
            Sign in
          </Button>
        </form>
        <Text>
          Don't have an account?{" "}
          <Link className="text-white underline" to="/register">
            Register
          </Link>
        </Text>
      </section>
    </main>
  );
}
