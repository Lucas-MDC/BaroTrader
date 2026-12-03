import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HOME_ROUTE } from '../shared/navigation.js';
import { logoutUser } from '../shared/sessionClient.js';
import { useAuth } from '../shared/authContext.jsx';

export default function Account() {
  const navigate = useNavigate();
  const { user, clearAuthentication } = useAuth();
  const createdAt = user?.createdAt ? new Date(user.createdAt) : null;
  const hasValidCreatedAt =
    createdAt instanceof Date && !Number.isNaN(createdAt.getTime());
  const formattedCreatedAt = hasValidCreatedAt
    ? new Intl.DateTimeFormat(undefined, {
      dateStyle: 'long',
      timeStyle: 'short'
    }).format(createdAt)
    : null;

  useEffect(() => {
    document.title = 'Profile';
  }, []);

  async function handleLogout(event) {
    event.preventDefault();

    try {
      await logoutUser();
    } catch (err) {
      console.error('Failed to logout', err);
    } finally {
      clearAuthentication();
      navigate(HOME_ROUTE, { replace: true });
    }
  }

  return (
    <>
      <header>
        <h1>Profile</h1>

        <div className="header-right">
          <button id="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main>
        <div className="container">
          <section id="profile-details" aria-labelledby="profile-details-heading">
            <h2 id="profile-details-heading">Profile details</h2>
            <p>
              Member since{' '}
              {hasValidCreatedAt ? (
                <time dateTime={createdAt.toISOString()}>{formattedCreatedAt}</time>
              ) : (
                'unavailable'
              )}
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
