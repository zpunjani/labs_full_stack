import EmployeeDirectory from "../employee-directory/employee-directory";
import EmployeeForm from '../employee-form/employee-form';
import  { useEmployee } from '../../hooks/useEmployee';
import { useUser, Show, SignInButton } from "@clerk/react";

function Employees()   {
    const { user } = useUser();
    const isAdmin = user?.publicMetadata?.role === "admin";

    const { departments, loading, error, addEmployee } = useEmployee();

    if (loading) {
        return <p>Loading...</p>;
    }

    return (
        <>
            {error && <p>{error}</p>}
            <EmployeeDirectory departments={departments} />

            <Show when="signed-in">
                {isAdmin ? (
                    <EmployeeForm departments={departments} onAddEmployee={addEmployee} />
                ) : (
                    <p>Only Admins can add employees</p>
                )}
            </Show>

            <Show when="signed-out">
                <section>
                    <p>You must be logged in.</p>
                    <SignInButton mode="modal">
                        <button>Log In</button>
                    </SignInButton>
                </section>
            </Show>
        </>
    );
}
export default Employees