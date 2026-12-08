export function SignedOutNotice({ onRetry }) {
  return (
    <div>
      <p>You've been signed out. Sign in again to continue.</p>
      <p>Whoops, you got kicked out. That is on you, so just log in again already.</p>
      <button onClick={onRetry}>Tap to retry</button>
    </div>
  );
}
