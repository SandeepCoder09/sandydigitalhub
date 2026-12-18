import Image from 'next/image';
import type { ReactNode } from 'react';
import { UniverseFooter } from './UniverseFooter';
import { UniverseHeader } from './UniverseHeader';

interface UniverseAuthFrameProps {
  children: ReactNode;
  mode: 'login' | 'signup';
}

export function UniverseAuthFrame({ children, mode }: UniverseAuthFrameProps) {
  const isSignup = mode === 'signup';

  return (
    <div className="universe-shell universe-auth-shell">
      <a href="#auth-content" className="universe-skip-link">Skip to form</a>
      <UniverseHeader />
      <main id="auth-content" className="universe-auth-main">
        <section className="universe-auth-scene" aria-labelledby="auth-scene-title">
          <Image
            src="/background-pic/bg-image.png"
            alt="A wolf on a floating island beneath a distant blue planet"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 58vw"
            className="universe-auth-image"
          />
          <div className="universe-auth-scene-shade" />
          <div className="universe-auth-story">
            <p className="universe-eyebrow"><span className="universe-status-dot" /> A little corner of the internet, by Sandeep</p>
            <h1 id="auth-scene-title">
              {isSignup ? <>Come on in.<br /><em>There’s room for you.</em></> : <>Good to see<br /><em>you again.</em></>}
            </h1>
            <p>
              {isSignup
                ? 'Make an account to keep your projects and service updates in one place. It only takes a moment.'
                : 'Sign in to pick up where you left off with your account and service requests.'}
            </p>
            <span className="universe-auth-photo-credit">THE UNIVERSE IS A WORK IN PROGRESS · SDH</span>
          </div>
        </section>
        <section className="universe-auth-form-side" aria-label={isSignup ? 'Create your account' : 'Sign in to your account'}>
          <div className="universe-auth-form-card">
            <div className="universe-auth-form-heading">
              <span className="universe-auth-kicker">{isSignup ? 'LET’S GET YOU SET UP' : 'YOUR ACCOUNT'}</span>
              <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2>
              <p>{isSignup ? 'A few details, then you’re in.' : 'Enter your details below to sign in.'}</p>
            </div>
            {children}
          </div>
        </section>
      </main>
      <UniverseFooter />
    </div>
  );
}
