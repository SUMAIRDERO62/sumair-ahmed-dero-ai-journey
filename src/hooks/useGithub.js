import { useEffect, useState } from 'react';
import { profile } from '../data';

const CACHE_KEY = 'portfolio-github-v1';
const CACHE_TTL = 10 * 60 * 1000;

let memoryCache = null;

function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!saved.user || !Array.isArray(saved.repos) || !Number.isFinite(saved.updatedAt)) return null;
    return saved;
  } catch (error) {
    console.warn('GitHub cache could not be read.', error);
    return null;
  }
}

function writeCache(value) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(value));
  } catch (error) {
    console.warn('GitHub cache could not be saved.', error);
  }
}

async function fetchJson(url, signal) {
  const response = await fetch(url, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!response.ok) {
    const remaining = response.headers.get('x-ratelimit-remaining');
    const reset = response.headers.get('x-ratelimit-reset');
    if (response.status === 429 || (response.status === 403 && remaining === '0')) {
      const resetTime = Number(reset);
      const retryAt = reset && Number.isFinite(resetTime)
        ? new Date(resetTime * 1000).toLocaleTimeString()
        : 'later';
      throw new Error(`GitHub API rate limit reached. Try again after ${retryAt}.`);
    }
    throw new Error(`GitHub API returned ${response.status}.`);
  }
  return response.json();
}

export function useGithub() {
  const [state, setState] = useState(() => {
    const cached = memoryCache || readCache();
    if (cached) memoryCache = cached;
    const fresh = cached && Date.now() - cached.updatedAt < CACHE_TTL;
    return {
      status: fresh ? 'ready' : 'loading',
      user: cached?.user || null,
      repos: cached?.repos || [],
      source: cached ? 'cache' : 'curated',
      error: null,
    };
  });

  useEffect(() => {
    const cached = memoryCache || readCache();
    if (cached) memoryCache = cached;

    if (cached && Date.now() - cached.updatedAt < CACHE_TTL) {
      return undefined;
    }

    const controller = new AbortController();
    const requests = [
      fetchJson(`https://api.github.com/users/${profile.github}`, controller.signal),
      fetchJson(`https://api.github.com/users/${profile.github}/repos?per_page=100&sort=updated`, controller.signal),
    ];

    Promise.all(requests)
      .then(([user, repos]) => {
        const value = {
          user,
          repos: repos.filter((repo) => !repo.fork),
          updatedAt: Date.now(),
        };
        memoryCache = value;
        writeCache(value);
        setState({ status: 'ready', ...value, source: 'live', error: null });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        if (cached) {
          setState({
            status: 'ready',
            user: cached.user,
            repos: cached.repos,
            source: 'cache',
            error: error.message,
          });
          return;
        }
        setState({ status: 'error', user: null, repos: [], source: 'curated', error: error.message });
      });

    return () => controller.abort();
  }, []);

  return state;
}
