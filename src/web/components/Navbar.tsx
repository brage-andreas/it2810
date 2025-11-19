import {
  IconHeart,
  IconHome,
  IconLaurelWreathFilled,
  IconLoader2,
  IconLogin,
  IconLogout2,
  IconMenu2,
  IconMicrophone2,
  IconMusic,
  IconUser,
  IconUserPlus,
} from "@tabler/icons-react";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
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
import { Link } from "./catalyst-ui/Link.tsx";
import { Text } from "./catalyst-ui/Text.tsx";
import { cn } from "../utils/cn.ts";

const SCROLL_PIXEL_THRESHOLD = 10;

const navigationItems = [
  {
    icon: IconHome,
    name: "Home",
    to: "/",
  },
  {
    icon: IconMusic,
    name: "Songs",
    to: "/songs",
  },
  {
    icon: IconMicrophone2,
    name: "Artists",
    to: "/artists",
  },
  {
    icon: IconLaurelWreathFilled,
    name: "Leaderboard",
    to: "/leaderboard",
  },
] as const;

export default function Navbar() {
  const session = useSession();
  const { pathname } = useLocation();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      return setScrolled(window.scrollY > SCROLL_PIXEL_THRESHOLD);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      return window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <NavbarComponent
      className={cn(
        "sticky top-8 z-10 flex flex-row gap-4 items-center rounded-xl transition-all duration-300",
        scrolled && "px-3 -mx-3 backdrop-blur-md bg-amber-900/50"
      )}
    >
      <Link aria-label="Home" className="flex flex-row gap-4 items-center" to="/">
        <img
          alt="R☆YS Logo"
          className={cn("size-10 md:size-12 rounded-md", scrolled && "drop-shadow-md")}
          src="/project2/rays.png"
        />
      </Link>

      <NavbarSection className="max-[30rem]:hidden">
        {navigationItems.map(({ icon: Icon, name, to }) => {
          return (
            <NavbarItem aria-label={name} current={pathname === to} key={name} to={to}>
              <Icon size="1.25rem" />
              <span className="max-[50rem]:hidden">{name}</span>
            </NavbarItem>
          );
        })}
      </NavbarSection>

      <NavbarSpacer />

      {session.status === "unauthenticated" && <NotSignedInButtons pathname={pathname} />}
      {session.status === "authenticated" && <SignedInButtons session={session} />}
      {session.status === "loading" && (
        <Text>
          <IconLoader2 className="animate-spin" size="1.5rem" />
        </Text>
      )}

      <NavbarSection className="min-[30rem]:hidden">
        <MobileDropdown />
      </NavbarSection>
    </NavbarComponent>
  );
}

function MobileDropdown() {
  return (
    <Dropdown>
      <DropdownButton aria-label="Menu" as={NavbarItem} data-testid="mobile-menu">
        {({ active }) => {
          return (
            <IconMenu2 className={cn("transition-transform duration-300", active && "rotate-90")} size="1.25rem" />
          );
        }}
      </DropdownButton>
      <DropdownMenu
        anchor="bottom end"
        // The media query is duped to remove artifacts when resizing the window
        className="z-11 w-full py-4 gap-2 min-[30rem]:hidden"
        data-testid="mobile-menu-dropdown"
      >
        {navigationItems.map(({ icon: Icon, name, to }) => {
          return (
            <DropdownItem key={name} to={to}>
              <Icon data-slot="icon" size="1.25rem" />
              <DropdownLabel>{name}</DropdownLabel>
            </DropdownItem>
          );
        })}
      </DropdownMenu>
    </Dropdown>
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

      <NavbarItem aria-label="Register" current={isRegister} data-testid="to-register" to="/register">
        <IconUserPlus size="1.25rem" />
        <span className="max-sm:hidden">Register</span>
      </NavbarItem>
    </NavbarSection>
  );
}

function SignedInButtons(props: { session: SessionContextValue }) {
  if (!props.session.user) {
    return null;
  }

  const { avatarUri, displayName, username } = props.session.user;

  return (
    <NavbarSection>
      <Dropdown>
        <DropdownButton aria-label="User menu" as={NavbarItem} data-testid="user-menu">
          <img alt="User avatar" className="size-8 md:size-10 rounded-full" src={avatarUri} />
        </DropdownButton>
        <DropdownMenu anchor="bottom end" className="z-11" data-testid="user-menu-dropdown">
          <img
            alt="User avatar"
            className="col-start-1 row-start-1 rounded-sm size-5 sm:size-4 justify-self-center self-center"
            data-slot="avatar"
            src={avatarUri}
          />
          <div className="flex flex-col col-start-2 row-start-1">
            <Text className="font-lacquer">{displayName}</Text>
            <Text className="text-xs">{username}</Text>
          </div>

          <DropdownDivider />

          <DropdownItem to={`/user/${username}`}>
            <IconUser data-slot="icon" size="1.25rem" />
            <DropdownLabel>My profile</DropdownLabel>
          </DropdownItem>
          <DropdownItem to="/songs/?favorites=true">
            <IconHeart data-slot="icon" size="1.25rem" />
            <DropdownLabel>My favorites</DropdownLabel>
          </DropdownItem>

          <DropdownDivider />

          <DropdownItem
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onClick={props.session.logout}
          >
            <IconLogout2 data-slot="icon" size="1.25rem" />
            <DropdownLabel>Sign out</DropdownLabel>
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </NavbarSection>
  );
}
