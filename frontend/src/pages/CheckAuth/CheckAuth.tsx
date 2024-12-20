import { useAuth } from '../../hooks/AuthProvider';

export const CheckAuth = () => {
  const auth = useAuth();
  console.log(auth);

  return (
    <div className="container">
      <div>
        <h1>Welcome! {auth.email}</h1>
        <button onClick={() => auth.logOut()} className="btn-submit">
          logout
        </button>
      </div>
    </div>
  );
};
