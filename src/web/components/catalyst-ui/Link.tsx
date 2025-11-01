import * as Headless from "@headlessui/react";
import { forwardRef } from "react";
import {
  Link as RouterLink,
  type LinkProps as RouterLinkProps,
} from "react-router-dom";

export const Link = forwardRef<HTMLAnchorElement, RouterLinkProps>(function Link(props, ref) {
    return (
      <Headless.DataInteractive>
        <RouterLink {...props} ref={ref} />
      </Headless.DataInteractive>
    );
  }
);
