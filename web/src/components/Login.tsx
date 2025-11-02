import React, { useState } from 'react';

// Placeholder component to be replaced via multimodal "design to code"
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        // TODO: wire to API /login
        alert(`Email: ${email}`);
      }}
    >
      <label>
        Email
        <input
          aria-label="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          type="email"
          required
        />
      </label>
      <label>
        Password
        <input
          aria-label="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          type="password"
          required
        />
      </label>
      <button type="submit">Login</button>
    </form>
  );
}