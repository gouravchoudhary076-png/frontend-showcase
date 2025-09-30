"use client";

import * as React from "react";
import { toast as hotToast } from "react-hot-toast";

export interface ToastProps {
  id?: string;
  message: string;
  type?: "success" | "error" | "loading" | "default";
  duration?: number; // optional, allows custom toast duration
}

export function useToast() {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  const showToast = (props: ToastProps) => {
    let id: string;

    const options = props.duration ? { duration: props.duration } : {};

    switch (props.type) {
      case "success":
        id = hotToast.success(props.message, options);
        break;
      case "error":
        id = hotToast.error(props.message, options);
        break;
      case "loading":
        id = hotToast.loading(props.message, options);
        break;
      default:
        id = hotToast(props.message, options);
    }

    setToasts((prev) => [...prev, { ...props, id }]);
    return id;
  };

  const dismiss = (id?: string) => {
    if (id) {
      hotToast.dismiss(id);
      setToasts((prev) => prev.filter((t) => t.id !== id));
    } else {
      hotToast.dismiss();
      setToasts([]);
    }
  };

  return {
    toasts,
    toast: showToast,
    dismiss,
  };
}
