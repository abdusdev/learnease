import React from 'react';
import { ClerkLoaded, ClerkLoading, SignIn } from '@clerk/clerk-react';
import { Link, useSearchParams } from 'react-router-dom';
import { getSafeReturnTo } from '../../../lib/authRedirect.js';

const SignInPage = () => {
  const [searchParams] = useSearchParams();
  const returnTo = getSafeReturnTo(searchParams.get('redirect_url'));

  return (
    <main id="main-content" tabIndex={-1} className="flex flex-col gap-4 justify-center items-center min-h-screen bg-[#070229] px-4 pb-12 pt-24">
      {searchParams.get('reason') === 'signin-required' && (
        <p role="status" className="max-w-sm text-center text-white">
          Sign in to continue to your requested page. You’ll return there after signing in.
        </p>
      )}
      <ClerkLoading>
        <p role="status" className="text-white">Loading sign-in…</p>
      </ClerkLoading>
      <ClerkLoaded><div className="w-full max-w-sm [&_.cl-rootBox]:w-full [&_.cl-cardBox]:w-full">
      <SignIn
        path="/signin"
        routing="path"
        signUpUrl={`/signup?redirect_url=${encodeURIComponent(returnTo)}`}
        forceRedirectUrl={returnTo}
        signUpForceRedirectUrl={returnTo}
      />
      </div></ClerkLoaded>
      <Link to="/" className="inline-flex min-h-11 items-center rounded px-3 text-white underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Back to home
      </Link>
    </main>
  );
};

export default SignInPage;
