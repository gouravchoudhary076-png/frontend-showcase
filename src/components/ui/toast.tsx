import toast, { Toaster } from "react-hot-toast";

export default function Example() {
  return (
    <div>
      <button onClick={() => toast.success("Saved!")}>
        Show Toast
      </button>
      <Toaster />
    </div>
  );
}
