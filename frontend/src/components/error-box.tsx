"use client";

import { Component, type ReactNode } from "react";

/**
 * Harness glue, not doc code. Where a page's snippet throws when it renders —
 * an undefined component, a missing value — this shows the error on screen so
 * the failure is visible and the rest of the demo keeps running. It never
 * substitutes working UI for the snippet.
 */
export class ErrorBox extends Component<
  { label: string; children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div
        data-testid="snippet-error"
        className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-sm text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
      >
        <p className="font-semibold">{this.props.label} crashed as printed</p>
        <p className="mt-1 font-mono text-xs">
          {this.state.error.name}: {this.state.error.message}
        </p>
      </div>
    );
  }
}
