"use client";
import type { ComponentProps } from "react";

export function ConfirmButton({ message = "Delete this permanently?", ...props }: ComponentProps<"button"> & { message?: string }) {
  return <button {...props} onClick={(e) => { if (!confirm(message)) e.preventDefault(); }} />;
}
