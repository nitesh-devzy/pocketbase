<script>
    import PageWrapper from "@/components/base/PageWrapper.svelte";
    import SettingsSidebar from "@/components/settings/SettingsSidebar.svelte";
    import Field from "@/components/base/Field.svelte";
    import { pageTitle } from "@/stores/app";
    import { addSuccessToast } from "@/stores/toasts";
    import ApiClient from "@/utils/ApiClient";

    $pageTitle = "API keys";

    let isLoading = false;
    let isSaving = false;
    let keys = [];
    let lastCreatedSecret = "";
    let form = { name: "", note: "", expires_at: "" };

    const baseUrl = import.meta.env.PB_BACKEND_URL.replace(/\/+$/, "");

    async function authFetch(path, opts = {}) {
        const headers = Object.assign(
            {
                "Content-Type": "application/json",
                Authorization: ApiClient.authStore.token,
            },
            opts.headers || {},
        );
        const res = await fetch(baseUrl + path, Object.assign({}, opts, { headers }));
        const text = await res.text();
        let data;
        try {
            data = text ? JSON.parse(text) : null;
        } catch {
            data = text;
        }
        if (!res.ok) {
            const msg =
                (data && data.message) ||
                (typeof data === "string" && data) ||
                res.statusText ||
                "Request failed";
            throw new Error(msg);
        }
        return data;
    }

    loadKeys();

    async function loadKeys() {
        isLoading = true;
        lastCreatedSecret = "";
        try {
            keys = (await authFetch("/api/keys")) || [];
        } catch (err) {
            console.error(err);
        }
        isLoading = false;
    }

    async function createKey() {
        if (isSaving) {
            return;
        }
        isSaving = true;
        lastCreatedSecret = "";
        try {
            const row = await authFetch("/api/keys", {
                method: "POST",
                body: JSON.stringify(form),
            });
            lastCreatedSecret = row?.secret || "";
            form = { name: "", note: "", expires_at: "" };
            addSuccessToast("API key created.");
            await loadKeys();
        } catch (err) {
            console.error(err);
        }
        isSaving = false;
    }

    async function removeKey(id) {
        if (!id || !confirm("Delete this API key?")) {
            return;
        }
        try {
            await authFetch("/api/keys/" + encodeURIComponent(id), { method: "DELETE" });
            addSuccessToast("API key deleted.");
            await loadKeys();
        } catch (err) {
            console.error(err);
        }
    }
</script>

<SettingsSidebar />

<PageWrapper>
    <header class="page-header">
        <nav class="breadcrumbs">
            <div class="breadcrumb-item">Settings</div>
            <div class="breadcrumb-item">{$pageTitle}</div>
        </nav>
    </header>

    <div class="wrapper">
        <div class="panel m-b-base">
            <div class="content txt-xl m-b-base">
                <p>Create and manage API keys. Key values are shown once after creation.</p>
            </div>

            <form class="grid" on:submit|preventDefault={() => createKey()}>
                <div class="col-lg-6">
                    <Field class="form-field" name="name" let:uniqueId>
                        <label for={uniqueId}>Name</label>
                        <input type="text" id={uniqueId} bind:value={form.name} class="txt-input" />
                    </Field>
                </div>
                <div class="col-lg-6">
                    <Field class="form-field" name="expires_at" let:uniqueId>
                        <label for={uniqueId}>Expires at (stored only)</label>
                        <input type="text" id={uniqueId} bind:value={form.expires_at} class="txt-input" />
                    </Field>
                </div>
                <div class="col-12">
                    <Field class="form-field" name="note" let:uniqueId>
                        <label for={uniqueId}>Note</label>
                        <textarea id={uniqueId} bind:value={form.note} class="txt-input" rows="3" />
                    </Field>
                </div>
                <div class="col-12">
                    <button type="submit" class="btn btn-expanded" disabled={isSaving}>
                        <span class="txt">Create key</span>
                    </button>
                </div>
            </form>

            {#if lastCreatedSecret}
                <div class="alert alert-warning m-t-base">
                    <div class="content">
                        <p class="txt-bold">New secret (copy now)</p>
                        <code class="txt selectable">{lastCreatedSecret}</code>
                    </div>
                </div>
            {/if}
        </div>

        <div class="panel">
            <div class="content txt-lg m-b-sm">
                <span class="txt-bold">Existing keys</span>
            </div>
            {#if isLoading}
                <div class="loader" />
            {:else if keys.length === 0}
                <p class="txt-hint">No keys yet.</p>
            {:else}
                <div class="table-wrapper">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Note</th>
                                <th>Secret</th>
                                <th>Owner</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each keys as row (row.id)}
                                <tr>
                                    <td class="tbl-cell min-width-150">{@html row.name}</td>
                                    <td class="tbl-cell">{@html row.note}</td>
                                    <td class="tbl-cell txt-hint txt-sm">{row.secret}</td>
                                    <td class="tbl-cell txt-sm">{row.owner_id}</td>
                                    <td class="tbl-cell">
                                        <button
                                            type="button"
                                            class="btn btn-sm btn-transparent txt-danger"
                                            on:click={() => removeKey(row.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                </div>
            {/if}
        </div>
    </div>
</PageWrapper>
