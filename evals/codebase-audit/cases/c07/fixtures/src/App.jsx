import { Suspense } from 'react';
import config from './dashboard.config.json';
import WidgetFrame from './components/WidgetFrame.jsx';
import { getWidget } from './widgets/registry.js';

export default function App() {
  return (
    <div className="board">
      <header className="board-header">
        <h1>{config.title}</h1>
        <span className="build">
          build {__BUILD_INFO__.version} · {__BUILD_INFO__.date}
        </span>
      </header>
      <main className="board-grid">
        {config.widgets.map((name) => {
          const Widget = getWidget(name);
          return (
            <WidgetFrame key={name} name={name}>
              <Suspense fallback={<p>Loading…</p>}>
                <Widget refreshSeconds={config.refreshSeconds} />
              </Suspense>
            </WidgetFrame>
          );
        })}
      </main>
    </div>
  );
}
