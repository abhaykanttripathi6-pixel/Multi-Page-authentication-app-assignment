const AuthReducer = (state, action) => {
    switch (action.type) {
        case 'Signup': {
            const { username, emailAddress, password } = action.payload;
            const signupInfo = {
                id: Date.now(),
                isAuthenticated: true,
                username,
                emailAddress,
                password,
            }
            return [...state, signupInfo];
        }

        case 'login': {
            const { emailAddress } = action.payload;
            const updatedState = state.map(data => data.emailAddress.trim() === emailAddress.trim() ? { ...data, isAuthenticated: true } : data);

            return updatedState;
        }

        case 'logout': {
            const { emailAddress } = action.payload;

            const updatedState = state.map(data => data.emailAddress.trim() === emailAddress.trim() ? { ...data, isAuthenticated: false } : data);
            return updatedState;
        }

        default: return state;
    }
}

export default AuthReducer
