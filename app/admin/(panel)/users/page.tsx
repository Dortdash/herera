import { updateUserAction } from '@/app/admin/actions';
import { AddUserForm, ResetPasswordForm } from '@/components/admin/UserForms';
import { getUsers, requireUser, ROLE_LABEL } from '@/lib/auth';

export default async function UsersPage() {
  const me = await requireUser('super_admin');
  const users = await getUsers();
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Admins and roles</h1>
          <p><b>Super admins</b> can do everything, including managing admins, exporting and deleting entries. <b>Admins</b> can edit website content and images, read entries and update their status.</p>
        </div>
      </div>
      <div className="adm-card">
        <div className="adm-scroll">
          <table className="adm-table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Password</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {users.map((u) => {
                const self = u.email === me.email;
                return (
                  <tr key={u.email}>
                    <td><b>{u.name}</b>{self && <span className="adm-pill" style={{ marginLeft: 8 }}>You</span>}</td>
                    <td>{u.email}</td>
                    <td><span className={`adm-pill${u.role === 'super_admin' ? ' new' : ''}`}>{ROLE_LABEL[u.role]}</span></td>
                    <td>{self ? <small>Change yours under My account</small> : <ResetPasswordForm email={u.email} />}</td>
                    <td style={{ textAlign: 'right' }}>
                      {!self && (
                        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                          <form action={updateUserAction}>
                            <input type="hidden" name="email" value={u.email} />
                            <input type="hidden" name="action" value={u.role === 'super_admin' ? 'make_admin' : 'make_super'} />
                            <button className="adm-btn small light" type="submit">{u.role === 'super_admin' ? 'Make admin' : 'Make super admin'}</button>
                          </form>
                          <form action={updateUserAction}>
                            <input type="hidden" name="email" value={u.email} />
                            <input type="hidden" name="action" value="remove" />
                            <button className="adm-btn small danger" type="submit">Remove</button>
                          </form>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="adm-card" style={{ marginTop: 20 }}>
        <h2 style={{ marginBottom: 16 }}>Add an admin</h2>
        <AddUserForm />
      </div>
    </>
  );
}
