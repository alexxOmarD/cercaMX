// Placeholder de CER-001 → CER-007 (enlace privado de Familia).
export default function Familia({ token }: { token: string }) {
  return <main><h1>Pagar por alguien</h1><p>Enlace {token.slice(0, 4)}… (CER-007).</p></main>;
}
