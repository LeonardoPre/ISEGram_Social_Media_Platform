import { useContext, createContext, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

type TokenPayload = {
  sub: string;
};

type AuthContextType = {
  token: string;
  email: any;
  loginAction: (data: { email: string; password: string }) => Promise<boolean>;
  logOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

const AuthProvider = ({ children }: AuthProviderProps) => {
  const parseToken = (token: string): TokenPayload | null => {
    try {
      return jwtDecode<TokenPayload>(token);
    } catch (error) {
      //console.error('Invalid token:', error);
      return null;
    }
  };

  const [token, setToken] = useState<string>(localStorage.getItem('site') || '');
  const [email, setEmail] = useState<any>(parseToken(token)?.sub);
  const navigate = useNavigate();

  const loginAction = async (data: { email: string; password: string }): Promise<boolean> => {
    try {
      console.log(data);
      const response = await fetch('http://172.17.0.2:5000/user/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      const res = await response.json();
      const token: string = res.access_token;
      if (token) {
        setEmail(data.email);
        setToken(token);
        localStorage.setItem('site', token);
        navigate('/');
        return true;
      } else {
        //alert('Email or password wrong');
        return false;
      }
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const logOut = () => {
    setEmail(null);
    setToken('');
    localStorage.removeItem('site');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ token, email, loginAction, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
