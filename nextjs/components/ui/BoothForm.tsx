'use client';

import { useRef, useState } from 'react';

const OK = 'Thanks. Dee reads the requests out at ten.';
const EMPTY = 'Write a song and an artist first.';

export default function BoothForm() {
  const input = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');

  return (
    <form
      data-8b-placeholder="form"
      className="bo-form"
      action="#booth"
      noValidate
      onSubmit={event => {
        event.preventDefault();
        if (!input.current?.value.trim()) { setMsg(EMPTY); input.current?.focus(); return; }
        setMsg(OK);
        event.currentTarget.reset();
      }}
    >
      <div className="bo-form-row">
        <label className="m-field">
          <span className="m-field__label">Request a record for Friday</span>
          <input className="m-field__input" type="text" name="request" autoComplete="off" placeholder="Song and artist" ref={input} />
        </label>
      </div>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send to the booth</span>
      </button>
      {" "}
      <p className="m-text bo-msg" role="status" aria-live="polite">{msg}</p>
      {" "}
      <template className="bo-ok" dangerouslySetInnerHTML={{ __html: OK }} />
      {" "}
      <template className="bo-empty" dangerouslySetInnerHTML={{ __html: EMPTY }} />
    </form>
  );
}
