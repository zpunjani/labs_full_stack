import EmployeeDirectory from "../employee-directory/employee-directory";
import EmployeeForm from '../employee-form/employee-form';
import  { useEmployee } from '../../hooks/useEmployee';
import { Show, SignInButton } from "@clerk/react";

function Employees()   {

    const { departments, loading, error, addEmployee } = useEmployee();

    if (loading) {
        return <p>Loading...</p>;
    }

    return (
        <>
            {error && <p>{error}</p>}
            <EmployeeDirectory departments={departments} />

            <Show when="signed-in">
                <EmployeeForm departments={departments} onAddEmployee={addEmployee} />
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