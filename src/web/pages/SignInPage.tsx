import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { z } from "zod";
import { ErrorMessage, Field, Label } from "../components/catalyst-ui/Fieldset.tsx";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { Input } from "../components/catalyst-ui/Input.tsx";
import { useSession } from "../session/use-session.ts";

const formSchema = z.object({
  password: z.string(),
  username: z.string().trim(),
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
    await session.login(data.username, data.password);

    form.reset();
  };

  return (
    <div className="flex flex-col gap-8">
      <Heading>Sign in to RAYS</Heading>
      {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
      <form className="flex flex-col w-full gap-4 max-w-sm" onSubmit={form.handleSubmit(onSubmit)}>
        <Field>
          <Label>Username</Label>
          <Input aria-required="true" autoComplete="username" type="text" {...form.register("username")} />
          <ErrorMessage role="alert">{form.formState.errors.username?.message}</ErrorMessage>
        </Field>
        <Field>
          <Label>Password</Label>
          <Input aria-required="true" autoComplete="current-password" type="password" {...form.register("password")} />
          <ErrorMessage role="alert">{form.formState.errors.password?.message}</ErrorMessage>
        </Field>
        <Button type="submit">Sign in</Button>
      </form>
    </div>
  );
}
