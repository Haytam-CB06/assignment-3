import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const emptyFilters = { query: '', locationId: '', sport: '', language: '' };

function localDateTimeTomorrow() {
  const date = new Date(Date.now() + 24 * 60 * 60 * 1000);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function blankSession() {
  return {
    title: '', sport: 'Yoga', locationId: '', instructorId: '',
    startsAt: localDateTimeTomorrow(), durationMinutes: '45',
    capacity: '12', seatsAvailable: '12',
  };
}

function friendlyError(payload, fallback) {
  return payload?.error?.message || fallback;
}

function App() {
  const [filters, setFilters] = useState(emptyFilters);
  const [applied, setApplied] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [pageResult, setPageResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [options, setOptions] = useState({ locations: [], instructors: [], languages: [] });
  const [optionsError, setOptionsError] = useState('');
  const [draft, setDraft] = useState(blankSession);
  const [creating, setCreating] = useState(false);
  const [createMessage, setCreateMessage] = useState('');
  const [createError, setCreateError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    let cancelled = false;
    async function loadSessions() {
      setLoading(true);
      setLoadError('');
      const params = new URLSearchParams({ page: String(page), pageSize: '2' });
      Object.entries(applied).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      try {
        const response = await fetch('/api/sessions?' + params);
        const payload = await response.json();
        if (!response.ok) throw new Error(friendlyError(payload, 'Could not load sessions.'));
        if (!cancelled) setPageResult(payload);
      } catch (error) {
        if (!cancelled) {
          setLoadError(error instanceof TypeError
            ? 'The session service is unavailable. Start the API and database, then refresh.'
            : error.message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadSessions();
    return () => { cancelled = true; };
  }, [applied, page, refreshKey]);

  useEffect(() => {
    let cancelled = false;
    async function loadOptions() {
      setOptionsError('');
      try {
        const response = await fetch('/api/options');
        const payload = await response.json();
        if (!response.ok) throw new Error(friendlyError(payload, 'Could not load session options.'));
        if (!cancelled) setOptions(payload);
      } catch {
        if (!cancelled) setOptionsError('Session options are unavailable. Check that the API and database are running.');
      }
    }
    loadOptions();
    return () => { cancelled = true; };
  }, []);

  function changeFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function changeDraft(key, value) {
    setDraft((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => ({ ...current, [key]: '' }));
  }

  function submitFilters(event) {
    event.preventDefault();
    setPage(1);
    setApplied({ ...filters });
  }

  function chooseSport(sport) {
    const next = { ...filters, sport };
    setFilters(next);
    setApplied(next);
    setPage(1);
  }

  function clearFilters() {
    setFilters({ ...emptyFilters });
    setApplied({ ...emptyFilters });
    setPage(1);
  }

  async function createNewSession(event) {
    event.preventDefault();
    setCreating(true);
    setCreateMessage('');
    setCreateError('');
    setFieldErrors({});
    try {
      const response = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...draft,
          locationId: Number(draft.locationId),
          instructorId: Number(draft.instructorId),
          startsAt: new Date(draft.startsAt).toISOString(),
          durationMinutes: Number(draft.durationMinutes),
          capacity: Number(draft.capacity),
          seatsAvailable: Number(draft.seatsAvailable),
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setCreateError(friendlyError(payload, 'The session could not be saved.'));
        setFieldErrors(payload?.error?.fields ?? {});
        return;
      }

      const created = payload.item;
      const nextFilters = { ...emptyFilters, query: created.title };
      setDraft(blankSession());
      setFilters(nextFilters);
      setApplied(nextFilters);
      setPage(1);
      setRefreshKey((value) => value + 1);
      setCreateMessage('Saved "' + created.title + '" to PostgreSQL. The list below now shows it.');
    } catch {
      setCreateError('The session service is unavailable. Check the API and database, then try again.');
    } finally {
      setCreating(false);
    }
  }

  const sessions = pageResult?.items ?? [];
  const totalPages = pageResult?.totalPages ?? 0;
  const sportOptions = ['Yoga', 'Pilates', 'Strength'];
  const totalItems = pageResult?.totalItems ?? 0;

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <span className="brand">Open Sessions<span aria-hidden="true">.</span></span>
        <span className="badge">Local PostgreSQL demo</span>
      </header>
      <main id="main" tabIndex={-1}>
        <div className="intro">
          <p className="eyebrow">A little movement, a little more possibility</p>
          <h1>Find your next session.</h1>
          <p>Search and add fictional group sessions. Records are saved in the local database.</p>
        </div>

        <section className="search-panel" aria-labelledby="filter-heading">
          <h2 id="filter-heading">Choose what works for you</h2>
          <form onSubmit={submitFilters} aria-labelledby="filter-heading">
            <div className="field-grid">
              <div className="field">
                <label htmlFor="session-query">Session name</label>
                <input id="session-query" type="search" value={filters.query} onChange={(event) => changeFilter('query', event.target.value)} placeholder="For example, Steady Start" />
              </div>
              <div className="field">
                <label htmlFor="session-location">Location</label>
                <select id="session-location" value={filters.locationId} onChange={(event) => changeFilter('locationId', event.target.value)}>
                  <option value="">Any location</option>
                  {options.locations.map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="session-sport">Sport</label>
                <select id="session-sport" value={filters.sport} onChange={(event) => changeFilter('sport', event.target.value)}>
                  <option value="">Any sport</option>
                  {sportOptions.map((sport) => <option key={sport} value={sport}>{sport}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="session-language">Session language</label>
                <select id="session-language" value={filters.language} onChange={(event) => changeFilter('language', event.target.value)}>
                  <option value="">Any language</option>
                  {options.languages.map((language) => <option key={language} value={language}>{language}</option>)}
                </select>
              </div>
            </div>
            <div className="actions">
              <button className="primary" type="submit">Find sessions</button>
              <button className="secondary" type="button" onClick={clearFilters}>Clear filters</button>
              <span className="hint">Filters use database queries and keep their selected values.</span>
            </div>
          </form>
        </section>

        <section className="shortcuts" aria-labelledby="sports-heading">
          <h2 id="sports-heading">Start with a sport</h2>
          <div className="sport-buttons">
            {sportOptions.map((sport) => <button type="button" key={sport} aria-pressed={applied.sport === sport} onClick={() => chooseSport(sport)}>{sport}</button>)}
          </div>
        </section>

        <section className="results" aria-labelledby="results-heading">
          <div className="results-header">
            <h2 id="results-heading">Available sessions</h2>
            <p role="status" aria-atomic="true">
              {loading ? 'Loading sessions…' : totalItems + ' ' + (totalItems === 1 ? 'session' : 'sessions') + ' found'}
            </p>
          </div>
          {loadError && <p className="notice error" role="alert">{loadError}</p>}
          {!loadError && !loading && sessions.length > 0 && (
            <ul className="session-list">
              {sessions.map((session) => (
                <li key={session.id}>
                  <article>
                    <span className="sport-tag">{session.sport}</span>
                    <h3>{session.title}</h3>
                    <p>{session.location} · {session.neighborhood}</p>
                    <p className="details">{session.language} with {session.instructor}</p>
                    <p className="details">{new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(session.startsAt))}</p>
                    <p className="details">{session.durationMinutes} minutes · {session.seatsAvailable} of {session.capacity} seats available</p>
                  </article>
                </li>
              ))}
            </ul>
          )}
          {!loadError && !loading && sessions.length === 0 && (
            <div className="empty-state">
              <h3>No matching sessions</h3>
              <p>Try another name or clear the filters to see all saved sessions.</p>
              <button className="secondary" type="button" onClick={clearFilters}>Show all sessions</button>
            </div>
          )}
          {!loadError && totalPages > 1 && (
            <nav className="pagination" aria-label="Session result pages">
              <button className="secondary" type="button" onClick={() => setPage((current) => current - 1)} disabled={page <= 1}>Previous</button>
              <span>Page {page} of {totalPages}</span>
              <button className="secondary" type="button" onClick={() => setPage((current) => current + 1)} disabled={page >= totalPages}>Next</button>
            </nav>
          )}
        </section>

        <section className="create-panel" aria-labelledby="create-heading">
          <h2 id="create-heading">Add a session</h2>
          <p className="section-intro">A saved record appears in the list and remains after a refresh.</p>
          {optionsError && <p className="notice error" role="alert">{optionsError}</p>}
          <form className="create-form" onSubmit={createNewSession}>
            <div className="field-grid create-grid">
              <div className="field">
                <label htmlFor="new-title">Session name</label>
                <input id="new-title" value={draft.title} onChange={(event) => changeDraft('title', event.target.value)} minLength="2" maxLength="80" required />
                {fieldErrors.title && <span className="field-error">{fieldErrors.title}</span>}
              </div>
              <div className="field">
                <label htmlFor="new-sport">Sport</label>
                <select id="new-sport" value={draft.sport} onChange={(event) => changeDraft('sport', event.target.value)} required>
                  {sportOptions.map((sport) => <option key={sport} value={sport}>{sport}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="new-location">Location</label>
                <select id="new-location" value={draft.locationId} onChange={(event) => changeDraft('locationId', event.target.value)} required disabled={!options.locations.length}>
                  <option value="">Choose a location</option>
                  {options.locations.map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}
                </select>
                {fieldErrors.locationId && <span className="field-error">{fieldErrors.locationId}</span>}
              </div>
              <div className="field">
                <label htmlFor="new-instructor">Instructor</label>
                <select id="new-instructor" value={draft.instructorId} onChange={(event) => changeDraft('instructorId', event.target.value)} required disabled={!options.instructors.length}>
                  <option value="">Choose an instructor</option>
                  {options.instructors.map((instructor) => <option key={instructor.id} value={instructor.id}>{instructor.name} ({instructor.language})</option>)}
                </select>
                {fieldErrors.instructorId && <span className="field-error">{fieldErrors.instructorId}</span>}
              </div>
              <div className="field">
                <label htmlFor="new-start">Starts at</label>
                <input id="new-start" type="datetime-local" value={draft.startsAt} onChange={(event) => changeDraft('startsAt', event.target.value)} required />
                {fieldErrors.startsAt && <span className="field-error">{fieldErrors.startsAt}</span>}
              </div>
              <div className="field">
                <label htmlFor="new-duration">Duration in minutes</label>
                <input id="new-duration" type="number" min="15" max="240" value={draft.durationMinutes} onChange={(event) => changeDraft('durationMinutes', event.target.value)} required />
                {fieldErrors.durationMinutes && <span className="field-error">{fieldErrors.durationMinutes}</span>}
              </div>
              <div className="field">
                <label htmlFor="new-capacity">Capacity</label>
                <input id="new-capacity" type="number" min="1" max="60" value={draft.capacity} onChange={(event) => changeDraft('capacity', event.target.value)} required />
                {fieldErrors.capacity && <span className="field-error">{fieldErrors.capacity}</span>}
              </div>
              <div className="field">
                <label htmlFor="new-seats">Seats available</label>
                <input id="new-seats" type="number" min="0" max={draft.capacity || 60} value={draft.seatsAvailable} onChange={(event) => changeDraft('seatsAvailable', event.target.value)} required />
                {fieldErrors.seatsAvailable && <span className="field-error">{fieldErrors.seatsAvailable}</span>}
              </div>
            </div>
            <div className="actions">
              <button className="primary" type="submit" disabled={creating || !options.locations.length || !options.instructors.length}>
                {creating ? 'Saving…' : 'Save session'}
              </button>
              <span className="hint">The database rejects duplicate names and seats above capacity.</span>
            </div>
          </form>
          {createMessage && <p className="notice success" role="status">{createMessage}</p>}
          {createError && <p className="notice error" role="alert">{createError}</p>}
        </section>
      </main>
      <footer>Original class project demo. Records stay in the local PostgreSQL database. No booking or live service connection.</footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
