export interface ApiResult<TErrors = Record<string, string>> {
  ok: boolean;
  message: string;
  errors?: TErrors;
  /** Returned by /api/checkout: short order number to quote to the customer */
  reference?: string;
}

/** POSTs JSON to an internal route handler and normalises the response. */
export async function postJson<TErrors = Record<string, string>>(url: string, body: unknown): Promise<ApiResult<TErrors>> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await response.json().catch(() => ({}))) as Partial<ApiResult<TErrors>>;
    return {
      ok: response.ok && data.ok !== false,
      message: data.message ?? (response.ok ? "Success." : "Something went wrong. Please try again."),
      errors: data.errors,
      reference: data.reference,
    };
  } catch {
    return { ok: false, message: "Network error. Please check your connection and try again." };
  }
}
