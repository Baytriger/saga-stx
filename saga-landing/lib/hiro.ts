import "server-only";

const HIRO_API = "https://api.hiro.so";

function hiroHeaders(): HeadersInit {
  const headers: Record<string, string> = { Accept: "application/json" };
  const key = process.env.HIRO_API_KEY;
  if (key) {
    // Confirmed header name per Hiro's own API key docs (docs.hiro.so/api-keys)
    headers["x-hiro-api-key"] = key;
  }
  return headers;
}

export type HiroStatus = {
  serverVersion: string;
  status: string;
  chainTipHeight: number;
  chainTipHash: string;
};

/** Live network status — a real, working call to api.hiro.so. */
export async function getNetworkStatus(): Promise<HiroStatus | null> {
  try {
    const res = await fetch(`${HIRO_API}/extended/v1/status`, {
      headers: hiroHeaders(),
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const d = await res.json();
    return {
      serverVersion: d.server_version,
      status: d.status,
      chainTipHeight: d.chain_tip?.block_height,
      chainTipHash: d.chain_tip?.block_hash,
    };
  } catch {
    return null;
  }
}

export type HiroContract = {
  contractId: string;
  txId: string;
  blockHeight: number;
  sourceCodeAvailable: boolean;
};

/**
 * Fetch a deployed contract by its full contract_id (e.g.
 * "SP2PABAF9FTAJYNFZH93XENAJ8FVY99RRM50D2JG9.some-contract").
 * Returns null (never fabricated) if the contract can't be found or the
 * request fails.
 */
export async function getContract(
  contractId: string
): Promise<HiroContract | null> {
  try {
    const res = await fetch(
      `${HIRO_API}/extended/v1/contract/${encodeURIComponent(contractId)}`,
      { headers: hiroHeaders(), next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    const d = await res.json();
    return {
      contractId: d.contract_id,
      txId: d.tx_id,
      blockHeight: d.block_height,
      sourceCodeAvailable: Boolean(d.source_code),
    };
  } catch {
    return null;
  }
}

export type HiroAddressTx = {
  txId: string;
  txType: string;
  status: string;
  blockHeight: number;
  burnBlockTimeIso: string | null;
};

/** Recent transactions for a Stacks address or contract principal. */
export async function getAddressTransactions(
  principal: string,
  limit = 10
): Promise<HiroAddressTx[]> {
  try {
    const res = await fetch(
      `${HIRO_API}/extended/v1/address/${encodeURIComponent(
        principal
      )}/transactions?limit=${limit}`,
      { headers: hiroHeaders(), next: { revalidate: 120 } }
    );
    if (!res.ok) return [];
    const d = await res.json();
    if (!Array.isArray(d.results)) return [];
    return d.results.map((tx: any) => ({
      txId: tx.tx_id,
      txType: tx.tx_type,
      status: tx.tx_status,
      blockHeight: tx.block_height,
      burnBlockTimeIso: tx.burn_block_time_iso ?? null,
    }));
  } catch {
    return [];
  }
}

/** STX balance via the current (non-deprecated) v2 balances endpoint. */
export async function getStxBalance(
  principal: string
): Promise<{ balanceMicroStx: string } | null> {
  try {
    const res = await fetch(
      `${HIRO_API}/extended/v2/addresses/${encodeURIComponent(
        principal
      )}/balances/stx`,
      { headers: hiroHeaders(), next: { revalidate: 120 } }
    );
    if (!res.ok) return null;
    const d = await res.json();
    return { balanceMicroStx: d.balance };
  } catch {
    return null;
  }
}
