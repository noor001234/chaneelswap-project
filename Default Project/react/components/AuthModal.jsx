/* AuthModal.jsx — demo login / sign up form */
(function () {
  const { Icon } = window.chaneeelswapIcons;
  const { useState } = React;

  window.CS = window.CS || {};

  window.CS.AuthModal = function AuthModal(props) {
    const { mode, onChangeMode, onClose, onSubmit } = props;
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    if (!mode) return null;
    const isSignup = mode === "signup";

    function handleSubmit(e) {
      e.preventDefault();
      onSubmit(isSignup ? "Account created (demo)" : "Logged in (demo)");
      onClose();
    }

    return (
      <>
        <div className="backdrop" onClick={onClose} />
        <div className="modal narrow" role="dialog" aria-modal="true" aria-label={isSignup ? "Sign Up" : "Log In"}>
          <div className="modal-header">
            <h2>{isSignup ? "Create your account" : "Log in to chaneeelswap"}</h2>
            <span className="spacer" />
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="x" size={19} /></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {isSignup && (
                <label className="field">
                  <span className="field-label">Full name</span>
                  <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" />
                </label>
              )}
              <label className="field">
                <span className="field-label">Email</span>
                <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </label>
              <label className="field">
                <span className="field-label">Password</span>
                <input className="input" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />
              </label>
              <button type="submit" className="btn btn-primary btn-lg btn-block">
                {isSignup ? "Sign Up" : "Log In"}
              </button>
            </form>

            <p style={{ textAlign: "center", marginTop: 18, fontSize: 13.5, color: "var(--foreground-soft)" }}>
              {isSignup ? "Already have an account?" : "New to chaneeelswap?"}{" "}
              <button type="button" className="btn btn-ghost btn-sm" style={{ color: "var(--primary-ink)" }} onClick={() => onChangeMode(isSignup ? "login" : "signup")}>
                {isSignup ? "Log In" : "Sign Up"}
              </button>
            </p>
            <p style={{ textAlign: "center", fontSize: 11.5, color: "var(--foreground-2)" }}>
              Demo interface — credentials are not sent anywhere.
            </p>
          </div>
        </div>
      </>
    );
  };
})();
