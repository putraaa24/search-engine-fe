import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchBar } from '../components/SearchBar';
import '../styles/ResultPage.css';

const API_BASE = import.meta.env.VITE_BASE_URL;

export const ResultPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [hits, setHits] = useState([]);
  const [totalHits, setTotalHits] = useState(0);
  const [processingTimeMs, setProcessingTimeMs] = useState(null);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (!query) {
      setHits([]);
      setStatus('idle');
      return;
    }

    const controller = new AbortController();

    const fetchResults = async () => {
      setStatus('loading');
      try {
        const res = await fetch(
          `${API_BASE}/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!res.ok) {
          throw new Error(`Server merespons dengan status ${res.status}`);
        }

        const data = await res.json();
        setHits(data.hits || []);
        setTotalHits(data.estimatedTotalHits ?? data.hits?.length ?? 0);
        setProcessingTimeMs(data.processingTimeMs ?? null);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        console.error('Gagal mengambil hasil pencarian:', err);
        setStatus('error');
      }
    };

    fetchResults();

    return () => controller.abort();
  }, [query]);

  return (
    <div className="result-page">
      <header className="result-page__header">
        <SearchBar defaultValue={query} />
      </header>

      <main className="result-page__body">
        {status === 'idle' && (
          <p className="result-page__hint">
            Masukkan kata kunci untuk mulai mencari.
          </p>
        )}

        {status === 'loading' && (
          <p className="result-page__hint">Mencari "{query}"…</p>
        )}

        {status === 'error' && (
          <p className="result-page__error">
            Terjadi kesalahan saat mengambil hasil. Pastikan server backend
            aktif di {API_BASE}.
          </p>
        )}

        {status === 'success' && (
          <>
            <p className="result-page__meta">
              Menampilkan sekitar {totalHits.toLocaleString('id-ID')} hasil
              {processingTimeMs !== null &&
                ` (${processingTimeMs} ms)`} untuk <strong>"{query}"</strong>
            </p>

            {hits.length === 0 ? (
              <p className="result-page__hint">
                Tidak ada dokumen yang cocok dengan kata kunci tersebut.
              </p>
            ) : (
              <ul className="result-list">
                {hits.map((hit) => (
                  <ResultItem key={hit.id ?? hit._id ?? hit.title} hit={hit} />
                ))}
              </ul>
            )}
          </>
        )}
      </main>
    </div>
  );
};

function ResultItem({ hit }) {
  const formatted = hit._formatted || {};

  return (
    <li className="result-item">
      <a
        className="result-item__title"
        href={hit.link || hit.url || '#'}
        target="_blank"
        rel="noopener noreferrer"
        dangerouslySetInnerHTML={{ __html: formatted.title || hit.title }}
      />

      <div className="result-item__meta">
        {hit.penulis && (
          <span className="result-item__author">{hit.penulis}</span>
        )}
        {formatted.nama_jurnal && (
          <span
            className="result-item__journal"
            dangerouslySetInnerHTML={{ __html: formatted.nama_jurnal }}
          />
        )}
        {hit.tahun && <span className="result-item__year">{hit.tahun}</span>}
        {formatted.institusi && (
          <span
            className="result-item__institution"
            dangerouslySetInnerHTML={{ __html: formatted.institusi }}
          />
        )}
      </div>

      {hit.abstrak && <p className="result-item__snippet">{hit.abstrak}</p>}
    </li>
  );
}
