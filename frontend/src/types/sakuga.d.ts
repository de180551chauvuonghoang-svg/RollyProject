import type * as React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-button": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          variant?: "primary" | "secondary";
          size?: "sm" | "md";
          disabled?: boolean;
          type?: "button" | "submit" | "reset";
        },
        HTMLElement
      >;
      "sakuga-toggle": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          label?: string;
          checked?: boolean;
          disabled?: boolean;
        },
        HTMLElement
      >;
      "sakuga-progress": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          label?: string;
          value?: number;
        },
        HTMLElement
      >;
      "sakuga-rating": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          label?: string;
          value?: number;
          max?: number;
          disabled?: boolean;
        },
        HTMLElement
      >;
      "sakuga-tabs": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          selected?: number;
        },
        HTMLElement
      >;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-button": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          variant?: "primary" | "secondary";
          size?: "sm" | "md";
          disabled?: boolean;
          type?: "button" | "submit" | "reset";
        },
        HTMLElement
      >;
      "sakuga-toggle": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          label?: string;
          checked?: boolean;
          disabled?: boolean;
        },
        HTMLElement
      >;
      "sakuga-progress": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          label?: string;
          value?: number;
        },
        HTMLElement
      >;
      "sakuga-rating": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          label?: string;
          value?: number;
          max?: number;
          disabled?: boolean;
        },
        HTMLElement
      >;
      "sakuga-tabs": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          selected?: number;
        },
        HTMLElement
      >;
    }
  }
}
