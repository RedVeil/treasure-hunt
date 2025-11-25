"use client";

import { fetchOrCreateAccount } from "@/lib/account-utils";
import { userAtom } from "@/lib/store/account-store";
import { useAtom } from "jotai";
import { useState } from "react";

export default function HomeScreen() {
  const [user, setUser] = useAtom(userAtom);
  const [searcherName, setSearcherName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInUser()
  }

  async function signInUser() {
    if (searcherName.trim()) {
      fetchOrCreateAccount(searcherName).then(res => setUser({ id: res.id, name: res.user_name, puzzleIds: [] }))
      setIsSubmitted(true);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900">
      <main className="flex w-full max-w-2xl flex-col items-center justify-center px-6 py-12">
        <div className="w-full space-y-8 rounded-2xl bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:bg-zinc-800/80 sm:p-12">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-amber-900 dark:text-amber-200 sm:text-6xl">
              🏴‍☠️ Treasure Hunt
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-300">
              Welcome, brave searcher! Your quest for hidden treasures begins here.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="searcher-name"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Enter your searcher name
              </label>
              <input
                id="searcher-name"
                type="text"
                value={searcherName}
                onChange={(e) => setSearcherName(e.target.value)}
                placeholder="e.g., Captain Explorer"
                className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-lg text-zinc-900 placeholder-zinc-400 transition-all focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-amber-400"
                required
                disabled={isSubmitted}
              />
            </div>

            <button
              type="submit"
              disabled={!searcherName.trim()}
              className="w-full rounded-lg bg-amber-600 px-6 py-3 text-lg font-semibold text-white transition-all hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-500 dark:hover:bg-amber-600"
            >
              {isSubmitted ? "Starting Adventure..." : "Begin Your Quest"}
            </button>
          </form>

          {isSubmitted && (
            <div className="mt-4 text-center text-sm text-green-600 dark:text-green-400">
              ✓ Adventure started!
            </div>
          )}
        </div>
      </main>
    </div>
  );
} 