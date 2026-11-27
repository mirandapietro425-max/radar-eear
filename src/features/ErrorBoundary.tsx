import { Component, type ErrorInfo, type ReactNode } from 'react';

type State = { error: Error | null };
const STALE = /Loading chunk|dynamically imported module|Importing a module script failed|Failed to fetch dynamically/i;

/** Evita a tela branca: mostra recuperação em vez de derrubar o app inteiro. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };
  static getDerivedStateFromError(error: Error): State { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('[Radar] erro de renderização', error, info.componentStack); }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const stale = STALE.test(String(error.message));
    return (
      <div role="alert" className="x-error">
        <div className="surface">
          <div className="eyebrow accent-text">Radar EEAR</div>
          <h1>{stale ? 'Há uma versão nova do Radar' : 'Algo deu errado nesta tela'}</h1>
          <p className="muted">
            {stale ? 'Recarregue para atualizar os arquivos do app.' : 'Seu progresso de estudo fica salvo neste aparelho — esse erro não apaga dados.'}
          </p>
          <div className="button-row">
            <button className="primary-btn" onClick={() => (stale ? location.reload() : this.setState({ error: null }))}>{stale ? 'Recarregar' : 'Tentar novamente'}</button>
            <button className="secondary-btn" onClick={() => location.assign('/')}>Ir para o início</button>
          </div>
          {!stale && <details><summary>Detalhes técnicos</summary><pre>{String(error.stack || error.message).slice(0, 1200)}</pre></details>}
        </div>
      </div>
    );
  }
}
