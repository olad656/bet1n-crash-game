import React from 'react';
import { GoogleLogin } from 'react-google-login';

const LoginPage = () => {
    const responseGoogle = (response) => {
        console.log(response);
    }

    return (
        <div className="login-container">
            <h1>Login</h1>
            <GoogleLogin
                clientId="YOUR_CLIENT_ID"
                buttonText="Login with Google"
                onSuccess={responseGoogle}
                onFailure={responseGoogle}
                cookiePolicy={'single_host_origin'}
            />
            {/* Additional login components go here */}
        </div>
    );
};

export default LoginPage;