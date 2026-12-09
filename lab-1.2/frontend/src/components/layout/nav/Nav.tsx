import { NavLink } from "react-router-dom";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";

export function Nav() {
    return(
        <nav>
            < div className="page-links">
                <NavLink to="/employees">Employees</NavLink>
                <NavLink to="/organization">Organization</NavLink>
            </div>

            <div className="auth-links">
                <Show when= "signed-out">
                    <SignInButton mode="modal">
                        <button>Sign In</button>
                    </SignInButton>

                    <SignUpButton mode="modal">
                        <button>Register</button>
                    </SignUpButton>
                </Show>

                <Show when="signed-in">
                    <UserButton />
                </Show>
            </div>
                    
        </nav>
    )
}

export default Nav