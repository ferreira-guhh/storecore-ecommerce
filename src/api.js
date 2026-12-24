export const API = import.meta.env.VITE_API_URL || 'https://bazar-api-22ky.onrender.com';

const CHAVE_TOKEN = 'StoreCore_token';
export const salvarToken = (token) => localStorage.setItem(CHAVE_TOKEN, token);
export const limparToken = () => localStorage.removeItem(CHAVE_TOKEN);
export const temToken = () => Boolean(localStorage.getItem(CHAVE_TOKEN));

// Chamadas do painel: envia o login e transforma resposta de erro em exceção com a mensagem do servidor.
export async function apiAdmin(rota, opcoes = {}) {
  const res = await fetch(API + rota, {
    ...opcoes,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem(CHAVE_TOKEN)}` },
  });
  if (res.status === 401) {
    limparToken(); // login venceu: volta para a loja
    window.location.reload();
  }
  const dados = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(dados.erro || 'Erro de conexão com o servidor.');
  return dados;
}
