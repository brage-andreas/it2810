import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "urql";
import { useDebounce } from "use-debounce";
import { useEffect } from "react";
import { z } from "zod";
import { ErrorMessage, Field, Label } from "../components/catalyst-ui/Fieldset.tsx";
import { Heading } from "../components/catalyst-ui/Heading.tsx";
import { Button } from "../components/catalyst-ui/Button.tsx";
import { Input } from "../components/catalyst-ui/Input.tsx";
import { useSession } from "../session/use-session.ts";
import { mutations } from "../client/mutations.ts";
import { queries } from "../client/queries.ts";

const formSchema = z.object({
  displayName: z
    .string()
    .min(1, "Display name must be at least 1 character.")
    .max(100, "Display name must be at most 100 characters."),
  password: z
    .string()
    .min(3, "Password must be at least 3 characters.")
    .max(100, "Password must be at most 100 characters."),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters.")
    .max(50, "Username must be at most 50 characters.")
    .regex(/^[a-z0-9_-]{3,50}$/, "Username must be lowercase, and can only contain numbers, dashes, and underscores."),
});

type FormResult = z.output<typeof formSchema>;

export default function RegisterPage() {
  const session = useSession();
  const navigate = useNavigate();

  const [, registerUser] = useMutation(mutations.registerUser);

  const form = useForm<FormResult>({
    mode: "onBlur",
    resolver: zodResolver(formSchema),
  });

  const username = useWatch({
    control: form.control,
    name: "username",
  });

  const [debouncedUsername] = useDebounce(username, 300);

  const [{ data, fetching }] = useQuery({
    ...queries.usernameExists(debouncedUsername),
    pause: !debouncedUsername || form.formState.errors.username != null,
  });

  useEffect(() => {
    if (session.status === "authenticated") {
      void navigate("/");
    }
  }, [session.status, navigate]);

  useEffect(() => {
    if (!debouncedUsername) {
      form.clearErrors("username");

      return;
    }

    if (!fetching && data?.usernameExists) {
      form.setError("username", { message: "Username is not available.", type: "validate" });
    } else if (
      !fetching && // Only clear the availability error, not all potential errors
      form.formState.errors.username?.message === "Username is not available."
    ) {
      form.clearErrors("username");
    }
  }, [debouncedUsername, data, fetching, form]);

  const onSubmit = async (data: FormResult) => {
    await registerUser({
      input: {
        displayName: data.displayName,
        password: data.password,
        username: data.username,
      },
    });

    await session.login(data.username, data.password);

    form.reset();
  };

  return (
    <div className="flex flex-col gap-8">
      <Heading>Become a RAYS member</Heading>
      {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
      <form className="flex flex-col w-full gap-4 max-w-sm" onSubmit={form.handleSubmit(onSubmit)}>
        <Field>
          <Label>Username</Label>
          <Input aria-required="true" autoComplete="username" type="text" {...form.register("username")} />
          <ErrorMessage role="alert">{form.formState.errors.username?.message}</ErrorMessage>
        </Field>
        <Field>
          <Label>Display name</Label>
          <Input aria-required="true" type="text" {...form.register("displayName")} />
          <ErrorMessage role="alert">{form.formState.errors.displayName?.message}</ErrorMessage>
        </Field>
        <Field>
          <Label>Password</Label>
          <Input aria-required="true" autoComplete="new-password" type="password" {...form.register("password")} />
          <ErrorMessage role="alert">{form.formState.errors.password?.message}</ErrorMessage>
        </Field>
        <Button type="submit">Register</Button>
      </form>
    </div>
  );
}
