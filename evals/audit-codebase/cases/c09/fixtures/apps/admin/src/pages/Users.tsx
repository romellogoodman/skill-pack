import { useEffect, useState } from 'react';
import { Button, Drawer } from '@fieldnote/ui';
import { formatDate } from '@fieldnote/utils';

type User = { id: string; name: string; email: string; role: 'surveyor' | 'staff'; joinedOn: string };

export function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [editing, setEditing] = useState<User | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/users', { signal: controller.signal })
      .then((response) => response.json())
      .then((body) => setUsers(body.users))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section>
      <h2>Users</h2>
      <table>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.role}</td>
              <td>{formatDate(user.joinedOn)}</td>
              <td>
                <Button variant="quiet" onClick={() => setEditing(user)}>
                  Edit
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Drawer open={editing !== null} title={editing?.name ?? ''} onClose={() => setEditing(null)}>
        {editing && (
          <p>
            {editing.email} · {editing.role}
          </p>
        )}
      </Drawer>
    </section>
  );
}
