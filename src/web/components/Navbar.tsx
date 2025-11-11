import { IconHeart, IconLoader2, IconLogin, IconLogout2, IconMusic, IconUser, IconUserPlus } from "@tabler/icons-react";
import { useLocation } from "react-router-dom";
import {
  Dropdown,
  DropdownButton,
  DropdownDivider,
  DropdownItem,
  DropdownLabel,
  DropdownMenu,
} from "./catalyst-ui/Dropdown.tsx";
import { Navbar as NavbarComponent, NavbarItem, NavbarSection, NavbarSpacer } from "./catalyst-ui/Navbar.tsx";
import { type SessionContextValue } from "../session/SessionContext.tsx";
import { useSession } from "../session/use-session.ts";
import { Heading } from "./catalyst-ui/Heading.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { Link } from "./catalyst-ui/Link.tsx";

export default function Navbar() {
  const session = useSession();
  const { pathname } = useLocation();

  return (
    <NavbarComponent className="sticky top-0 z-10 flex flex-row gap-4 items-center">
      <Link aria-label="Home" className="flex flex-row gap-4 items-center" to="/">
        <img alt="R☆YS Logo" className="w-12 h-12 rounded-md" src="rays.png" />

        <div className="flex flex-col gap-0">
          <Heading className="dark:text-[#f6e0bb] text-xl/5 font-bold" level={1}>
            RAYS
          </Heading>
          <Text className="dark:text-[#ecab3d] font-normal/5 font-lacquer [@media(max-width:350px)]:hidden">
            Rate your songs
          </Text>
        </div>
      </Link>

      <NavbarItem aria-label="Sign in" current={pathname === "/"} to="/">
        <IconMusic size="1.25rem" />
        <span className="max-sm:hidden">Home</span>
      </NavbarItem>

      <NavbarSpacer />

      {session.status === "unauthenticated" && <NotSignedInButtons pathname={pathname} />}
      {session.status === "authenticated" && (
        <SignedInButtons
          onLogout={() => {
            void session.logout();
          }}
          session={session}
        />
      )}
      {session.status === "loading" && (
        <Text>
          <IconLoader2 className="animate-spin" size="1.5rem" />
        </Text>
      )}
    </NavbarComponent>
  );
}

function NotSignedInButtons(props?: { pathname: string }) {
  const isSignIn = props?.pathname === "/sign-in";
  const isRegister = props?.pathname === "/register";

  return (
    <NavbarSection>
      <NavbarItem aria-label="Sign in" current={isSignIn} to="/sign-in">
        <IconLogin size="1.25rem" />
        <span className="max-sm:hidden">Sign in</span>
      </NavbarItem>

      <NavbarItem aria-label="Register" current={isRegister} to="/register">
        <IconUserPlus size="1.25rem" />
        <span className="max-sm:hidden">Register</span>
      </NavbarItem>
    </NavbarSection>
  );
}

function SignedInButtons(props: { onLogout?: () => void; session: SessionContextValue }) {
  if (!props.session.user) {
    return null;
  }

  const { avatarUri, displayName, username } = props.session.user;

  return (
    <NavbarSection>
      <Dropdown>
        <DropdownButton as={NavbarItem}>
          <img alt="User avatar" className="size-8 rounded-full" src={avatarUri} />
        </DropdownButton>
        <DropdownMenu anchor="bottom end" className="min-w-96">
          <img
            alt="User avatar"
            className="col-start-1 row-start-1 rounded-sm size-5 sm:size-4 justify-self-center self-center"
            data-slot="avatar"
            src={avatarUri}
          />
          <div className="flex flex-col col-start-2 row-start-1">
            <Text>{displayName}</Text>
            <Text className="text-xs">{username}</Text>
          </div>

          <DropdownDivider />

          <DropdownItem to={`/user/${username}`}>
            <IconUser data-slot="icon" size="1.25rem" />
            <DropdownLabel>My profile</DropdownLabel>
          </DropdownItem>
          <DropdownItem to="/?favorites=true">
            <IconHeart data-slot="icon" size="1.25rem" />
            <DropdownLabel>My favorites</DropdownLabel>
          </DropdownItem>

          <DropdownDivider />

          <DropdownItem onClick={props.onLogout}>
            <IconLogout2 data-slot="icon" size="1.25rem" />
            <DropdownLabel>Sign out</DropdownLabel>
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </NavbarSection>
  );
}
