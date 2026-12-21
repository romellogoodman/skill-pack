import { Invoices } from './pages/Invoices';
import { Users } from './pages/Users';

export function App() {
  return (
    <main>
      <h1>Fieldnote admin</h1>
      <Users />
      <Invoices />
    </main>
  );
}
