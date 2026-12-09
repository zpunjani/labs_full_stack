// Organization and management
import { useOrganization } from '../../hooks/useOrganization'
import OrganizationForm from '../organizationForm/Organization-form'
import { Show, SignInButton } from "@clerk/react";

function Organization() {
    const { roles, loading, error, addRole, removeRole } = useOrganization()

    if (loading) {
        return <p>Loading...</p>
    }

    return (
        <main>
            <h2>Organization</h2>

            {error && <p>{error}</p>}

            <div className="org-list">
                {roles.map((role) => (
                    <div className="org-row" key={`${role.firstName}-${role.lastName}`}>
                        <span className="org-name">
                            {role.firstName} {role.lastName}
                        </span>
                        <span className="org-role">
                            {role.role}
                        </span>

                        <Show when="signed-in">
                            <button 
                                type="button" 
                                onClick={() => removeRole(role)}>Delete
                            </button>
                        </Show>
                    </div>
                ))}
            </div>

            <Show when="signed-in">
                <OrganizationForm onAddRole={addRole} />
            </Show>

            <Show when="signed-out">
                <section>
                    <p>You must be logged in.</p>
                    <SignInButton mode="modal">
                        <button>Log In</button>
                    </SignInButton>
                </section>
            </Show>

        </main>
    )
}

export default Organization