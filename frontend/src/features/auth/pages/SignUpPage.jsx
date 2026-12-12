import React from 'react';
import { ClerkLoaded, ClerkLoading, SignUp } from '@clerk/clerk-react';
import { Link, useSearchParams } from 'react-router-dom';
import { getSafeReturnTo } from '../../../lib/authRedirect.js';

const SignUpPage = () => {
  const [searchParams] = useSearchParams();
  const returnTo = getSafeReturnTo(searchParams.get('redirect_url'));

  return (
    <main id="main-content" tabIndex={-1} className="flex flex-col gap-4 justify-center items-center min-h-screen bg-[#070229] px-4 pb-12 pt-24">
      <ClerkLoading>
        <p role="status" className="text-white">Loading sign-up…</p>
      </ClerkLoading>
      <ClerkLoaded>
      <SignUp
        path="/signup"      //  tells Clerk this is your local route
        routing="path"      //  ensures local React routing is used
        signInUrl={`/signin?redirect_url=${encodeURIComponent(returnTo)}`}
        forceRedirectUrl={returnTo}
        signInForceRedirectUrl={returnTo}
        appearance={{
          variables: {
            colorBackground: '#070229',  // dark background
            colorText: '#ffffff',         // text color
            colorPrimary: '#4f46e5',     // button primary color
            colorPrimaryText: '#ffffff', // button text color
          },
          elements: {
            rootBox: 'w-full max-w-sm',
            cardBox: 'w-full',
            card: 'w-full',
            formButtonPrimary: 'bg-indigo-600 hover:bg-indigo-700',
          },
        }}
      />
      </ClerkLoaded>
      <Link to="/" className="inline-flex min-h-11 items-center rounded px-3 text-white underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Back to home
      </Link>
    </main>
  );
};

export default SignUpPage;
