/**
 * Serviço de autenticação responsável por fornecer o token Bearer usado
 * nas chamadas à Web API do Dynamics 365.
 *
 * Em produção, substitua `getAccessToken` pela integração real com MSAL
 * (Azure AD), armazenando o token obtido via `acquireTokenSilent`.
 */

const ENV_TOKEN = import.meta.env.VITE_DYNAMICS_BEARER_TOKEN as string | undefined;

let runtimeToken: string | null = ENV_TOKEN ?? null;

export function setAccessToken(token: string): void {
  runtimeToken = token;
}

export function getAccessToken(): string {
  if (!runtimeToken) {
    throw new Error(
      'Token de acesso do Dynamics 365 não configurado. Defina VITE_DYNAMICS_BEARER_TOKEN ou chame setAccessToken().'
    );
  }
  return runtimeToken;
}

export function hasAccessToken(): boolean {
  return Boolean(runtimeToken);
}
