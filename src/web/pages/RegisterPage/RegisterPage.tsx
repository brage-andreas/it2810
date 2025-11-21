import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { useMutation, useQuery } from "urql";
import { useDebounce } from "use-debounce";
import { useEffect } from "react";
import { z } from "zod";
import { ErrorMessage, Field, Label } from "../../components/catalyst-ui/Fieldset.tsx";
import { Heading } from "../../components/catalyst-ui/Heading.tsx";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { Input } from "../../components/catalyst-ui/Input.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { useSession } from "../../session/use-session.ts";
import { ErrorCard } from "../../components/Error.tsx";
import { mutations } from "../../client/mutations.ts";
import { queries } from "../../client/queries.ts";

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

  const [{ data, error, fetching }] = useQuery({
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
    <main className="flex grow items-center justify-center">
      <section className="max-w-md w-full p-10 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-8 items-center">
        <Heading>Become a RAYS member</Heading>
        {error ? (
          <ErrorCard error={error} />
        ) : (
          // eslint-disable-next-line @typescript-eslint/no-misused-promises
          <form className="flex flex-col w-full gap-4 max-w-sm" onSubmit={form.handleSubmit(onSubmit)}>
            <Field>
              <Label>Username</Label>
              <Input
                aria-required="true"
                autoComplete="username"
                type="text"
                {...form.register("username")}
                className="backdrop-blur-md"
                data-testid="register-username"
              />
              <ErrorMessage role="alert">{form.formState.errors.username?.message}</ErrorMessage>
            </Field>
            <Field>
              <Label>Display name</Label>
              <Input
                aria-required="true"
                type="text"
                {...form.register("displayName")}
                className="backdrop-blur-md"
                data-testid="register-display-name"
              />
              <ErrorMessage role="alert">{form.formState.errors.displayName?.message}</ErrorMessage>
            </Field>
            <Field>
              <Label>Password</Label>
              <Input
                aria-required="true"
                autoComplete="new-password"
                type="password"
                {...form.register("password")}
                className="backdrop-blur-md"
                data-testid="register-password"
              />
              <ErrorMessage role="alert">{form.formState.errors.password?.message}</ErrorMessage>
            </Field>
            <Button color="violet" data-testid="register-submit" type="submit">
              Register
            </Button>
          </form>
        )}

        <Text>
          Already have an account?{" "}
          <Link className="text-white underline" to="/sign-in">
            Sign in
          </Link>
        </Text>
      </section>
    </main>
  );
}
