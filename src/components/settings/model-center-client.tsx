"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type ProviderRecord = {
  id: string;
  name: string;
  type: string;
  credentials?: Array<{
    id: string;
    displayName: string;
  }>;
};

export function ModelCenterClient({
  providers,
}: {
  providers: ProviderRecord[];
}) {
  const router = useRouter();
  const [providerList, setProviderList] = useState(providers);
  const [providerName, setProviderName] = useState("");
  const [providerType, setProviderType] = useState("openai");
  const [credentialName, setCredentialName] = useState("");
  const [credentialSecret, setCredentialSecret] = useState("");
  const [selectedProviderId, setSelectedProviderId] = useState(
    providers[0]?.id ?? "",
  );
  const [error, setError] = useState<string | null>(null);

  async function handleCreateProvider() {
    setError(null);
    const response = await fetch("/api/providers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: providerName,
        type: providerType,
      }),
    });
    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error ?? "Failed to create provider");
      return;
    }

    setProviderList((current) => [...current, payload.provider]);
    setSelectedProviderId(payload.provider.id);
    setProviderName("");
    router.refresh();
  }

  async function handleCreateCredential() {
    setError(null);
    const response = await fetch(
      `/api/providers/${selectedProviderId}/credentials`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          displayName: credentialName,
          secret: credentialSecret,
        }),
      },
    );
    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error ?? "Failed to save credential");
      return;
    }

    setCredentialName("");
    setCredentialSecret("");
    router.refresh();
  }

  return (
    <div className="grid gap-8">
      <section className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <label
          className="text-sm font-medium text-slate-700"
          htmlFor="provider-name"
        >
          Provider name
        </label>
        <input
          id="provider-name"
          value={providerName}
          onChange={(event) => setProviderName(event.target.value)}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <label
          className="text-sm font-medium text-slate-700"
          htmlFor="provider-type"
        >
          Provider type
        </label>
        <select
          id="provider-type"
          value={providerType}
          onChange={(event) => setProviderType(event.target.value)}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="openai">openai</option>
          <option value="anthropic">anthropic</option>
          <option value="google">google</option>
          <option value="openrouter">openrouter</option>
        </select>
        <button
          type="button"
          onClick={handleCreateProvider}
          className="w-fit rounded-xl bg-slate-950 px-4 py-2 text-sm font-medium text-white"
        >
          Add provider
        </button>
      </section>

      <section className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <label
          className="text-sm font-medium text-slate-700"
          htmlFor="credential-provider"
        >
          Provider
        </label>
        <select
          id="credential-provider"
          value={selectedProviderId}
          onChange={(event) => setSelectedProviderId(event.target.value)}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        >
          {providerList.map((provider) => (
            <option key={provider.id} value={provider.id}>
              {provider.name}
            </option>
          ))}
        </select>
        <label
          className="text-sm font-medium text-slate-700"
          htmlFor="credential-name"
        >
          Credential name
        </label>
        <input
          id="credential-name"
          value={credentialName}
          onChange={(event) => setCredentialName(event.target.value)}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <label
          className="text-sm font-medium text-slate-700"
          htmlFor="credential-secret"
        >
          API key
        </label>
        <input
          id="credential-secret"
          value={credentialSecret}
          onChange={(event) => setCredentialSecret(event.target.value)}
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={handleCreateCredential}
          className="w-fit rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900"
        >
          Save credential
        </button>
      </section>

      {error ? <p className="text-sm text-rose-700">{error}</p> : null}
    </div>
  );
}
