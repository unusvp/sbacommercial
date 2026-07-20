"use client";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-ink group-[.toaster]:text-parchment group-[.toaster]:border-ink group-[.toaster]:shadow-lg group-[.toaster]:rounded-sm",
          description: "group-[.toast]:text-parchment/80",
          actionButton: "group-[.toast]:bg-brass group-[.toast]:text-ink",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-ink",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
