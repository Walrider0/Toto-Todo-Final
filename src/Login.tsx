import { useState } from 'react';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const auth = getAuth();
    const navigate = useNavigate();

    const [authing, setAuthing] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const signInWithGoogle = async () => { // Connection with googles server
        setAuthing(true);

        signInWithPopup(auth, new GoogleAuthProvider())
        .then(response => {
            console.log(response.user.uid);
            navigate('/');
        })
        .catch(error => {
            console.log(error);
            setAuthing(false);
        });
    }

    // Email system
    const signInWithEmail = async () => {
        setAuthing(true);
        setError('');

        //Use FireBase to sign in

        signInWithEmailAndPassword(auth, email, password)
        .then(response => {
            console.log(response.user.uid);
            navigate('/');
        })
        .catch(error => {
            console.log(error);
            setError(error.messege);
            setAuthing(false);
        });
    }



  return (
    <div className='w-full h-screen flex'>
        <div className='w-1/2 h-full flex flex-col bg-[#282c34] items-center justify-center'>

        </div>

        {/* Right half of the screen */}
        <div className='w-1/2 h-full bg-[#1a1a1a] flex flex-col p-20 justify-center'>
            <div className='w-full flex flex-col max-w-[450px] mx-auto'>
                {/* Header section with the welcome sign */}
                <div className='w-full flex flex-col mb-10 text-white'>
                    <h3 className='text-4x1 font-bold mb-2'>Login</h3>
                    <p className='text-lg mb-4'>Welcome Back ! Please enter your details !</p>
                </div>


                {/* Field for email input and password */}
                <div className='w-full flex flex-col mb-6'>
                    <input 
                    type="email"
                    placeholder='Email'
                    className='w-full text-white py-2 mb-4 bg-tranparent border-b border-gray-500 focus:outline'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                        />

                    <input 
                    type="password"
                    placeholder='Password'
                    className='w-full text-white py-2 mb-4 bg-tranparent border-b border-gray-500 focus:outline'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} 
                        />
                </div>

                {/* Login button */}
                <div className='w-full flex flex-col mb-4'>
                    <button
                    className='w-full bg-transparent border border-white text-white my-2 font-semigold rounded-full'
                    onClick={signInWithEmail}
                    disabled={authing}>
                        Log In with Email and Password
                    </button>
                </div>

                {/*To display error */}
                {error && <div className='text-red-500 mb-4'>{error}</div>}


            </div>
        </div>
    </div>
  );
}

export default Login;
