"use client";

import { useEffect } from "react";

export default function UsersError({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  useEffect(() => {
    // no-op; keep this component client-side for possible future enhancements
  }, []);

  return (
    <div className="mx-auto w-full max-w-5xl p-4">
      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <h2 className="text-base font-semibold text-red-800">Failed to load users</h2>
        <p className="mt-1 text-sm text-red-700">
          {typeof error === "object" && error && "message" in error
            ? String((error as { message?: unknown }).message ?? "Unknown error")
            : "Unknown error"}
        </p>
        <button
          className="mt-3 rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
          onClick={() => reset()}
        >
          Retry
        </button>
      </div>
    </div>
  );
}

