import React, { useEffect, useMemo, useState } from 'react';

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyp7MQXMoBx-a9VsY9XHdgZEoKeK7YPJ-dc1UexuriX2606QuDDmcEGDJQiLSpHAXh8/exec';

const styles = {
  page: {
    minHeight: '100vh',
    padding: '32px 20px 48px',
    background:
      'radial-gradient(circle at top left, rgba(10, 166, 153, 0.18), transparent 32%), linear-gradient(135deg, #f5fbfa 0%, #edf4ff 100%)',
    color: '#132238',
    fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif'
  },
  shell: {
    maxWidth: 1120,
    margin: '0 auto'
  },
  hero: {
    display: 'grid',
    gap: 20,
    padding: 28,
    borderRadius: 28,
    background: 'rgba(255, 255, 255, 0.78)',
    backdropFilter: 'blur(16px)',
    boxShadow: '0 24px 60px rgba(30, 52, 96, 0.12)'
  },
  title: {
    margin: 0,
    fontSize: 'clamp(1.9rem, 4vw, 3rem)',
    fontWeight: 800,
    letterSpacing: '-0.04em'
  },
  subtitle: {
    margin: 0,
    maxWidth: 680,
    color: '#4a607d',
    fontSize: '1rem',
    lineHeight: 1.6
  },
  topBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 14,
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  statsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 14
  },
  statCard: {
    minWidth: 180,
    padding: '16px 18px',
    borderRadius: 20,
    background: 'linear-gradient(160deg, rgba(19, 34, 56, 0.96), rgba(28, 66, 123, 0.92))',
    color: '#ffffff',
    boxShadow: '0 20px 40px rgba(19, 34, 56, 0.18)'
  },
  statLabel: {
    margin: 0,
    fontSize: 13,
    opacity: 0.72,
    textTransform: 'uppercase',
    letterSpacing: '0.08em'
  },
  statValue: {
    margin: '10px 0 0',
    fontSize: 32,
    fontWeight: 800,
    letterSpacing: '-0.04em'
  },
  controls: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 12,
    alignItems: 'center'
  },
  searchWrap: {
    position: 'relative',
    minWidth: 'min(100%, 320px)',
    flex: '1 1 320px'
  },
  searchInput: {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 16,
    border: '1px solid rgba(19, 34, 56, 0.12)',
    background: '#ffffff',
    fontSize: 15,
    color: '#132238',
    outline: 'none',
    boxShadow: '0 12px 30px rgba(17, 33, 66, 0.06)'
  },
  button: {
    padding: '14px 18px',
    border: 0,
    borderRadius: 16,
    background: 'linear-gradient(135deg, #0a9b8e 0%, #1768ac 100%)',
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 14px 30px rgba(23, 104, 172, 0.25)'
  },
  section: {
    marginTop: 24,
    padding: 24,
    borderRadius: 24,
    background: 'rgba(255, 255, 255, 0.82)',
    boxShadow: '0 20px 50px rgba(30, 52, 96, 0.08)'
  },
  sectionHeader: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 10,
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  sectionTitle: {
    margin: 0,
    fontSize: 22,
    fontWeight: 800,
    letterSpacing: '-0.03em'
  },
  sectionMeta: {
    margin: 0,
    color: '#55708f',
    fontSize: 14
  },
  tablesGrid: {
    display: 'grid',
    gap: 10,
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
    alignItems: 'start'
  },
  tableCard: {
    minWidth: 0,
    padding: 12,
    borderRadius: 18,
    background: 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(244,248,255,0.98))',
    border: '1px solid rgba(19, 34, 56, 0.08)',
    boxShadow: '0 14px 30px rgba(30, 52, 96, 0.08)'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    tableLayout: 'fixed'
  },
  th: {
    textAlign: 'left',
    padding: '0 0 10px',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#68819d'
  },
  td: {
    padding: '12px 0',
    borderTop: '1px solid rgba(104, 129, 157, 0.14)',
    fontSize: 13,
    verticalAlign: 'top',
    overflowWrap: 'anywhere'
  },
  leadTimeBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '6px 10px',
    borderRadius: 999,
    background: 'rgba(10, 155, 142, 0.12)',
    color: '#0e6f67',
    fontWeight: 700,
    fontSize: 12,
    whiteSpace: 'nowrap'
  },
  stateCard: {
    padding: '28px 20px',
    borderRadius: 20,
    textAlign: 'center',
    background: 'linear-gradient(180deg, rgba(246, 249, 255, 0.95), rgba(255, 255, 255, 0.95))',
    color: '#48627c'
  },
  errorCard: {
    padding: '28px 20px',
    borderRadius: 20,
    textAlign: 'center',
    background: 'rgba(200, 32, 75, 0.08)',
    color: '#8a1739'
  }
};

function LeadTimeDashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const buildRequestUrl = (forceRefresh) => {
    const url = new URL(APPS_SCRIPT_URL);

    if (forceRefresh) {
      url.searchParams.set('refresh', '1');
    }

    return url.toString();
  };

  const fetchLeadTimes = async (options) => {
    const forceRefresh = Boolean(options && options.forceRefresh);

    setLoading(true);
    setError('');

    try {
      const response = await fetch(buildRequestUrl(forceRefresh), {
        method: 'GET',
        headers: {
          Accept: 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch lead-time data.');
      }

      const payload = await response.json();

      if (!payload.success || !Array.isArray(payload.data)) {
        throw new Error(payload.error || 'Invalid response from backend.');
      }

      setItems(payload.data);
    } catch (err) {
      setError(err.message || 'Something went wrong while loading data.');
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = 'Lead-Time Dashboard';
    fetchLeadTimes();
  }, []);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    const sortedItems = [...items].sort(function(a, b) {
      return a.category.localeCompare(b.category, undefined, {
        sensitivity: 'base'
      });
    });

    if (!query) {
      return sortedItems;
    }

    return sortedItems.filter(function(item) {
      return item.category.toLowerCase().includes(query);
    });
  }, [items, search]);

  const tableGroups = useMemo(() => {
    if (filteredItems.length === 0) {
      return [];
    }

    const tableCount = 5;
    const chunkSize = Math.ceil(filteredItems.length / tableCount);
    const groups = [];

    for (let index = 0; index < tableCount; index += 1) {
      const start = index * chunkSize;
      const group = filteredItems.slice(start, start + chunkSize);

      if (group.length > 0) {
        groups.push(group);
      }
    }

    return groups;
  }, [filteredItems]);

  return (
    <div style={styles.page}>
      <style>
        {`
          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
          }

          button:disabled {
            cursor: not-allowed;
            opacity: 0.7;
          }

          input::placeholder {
            color: #8aa0bb;
          }

          input:focus {
            border-color: rgba(23, 104, 172, 0.32);
            box-shadow: 0 0 0 4px rgba(23, 104, 172, 0.12), 0 12px 30px rgba(17, 33, 66, 0.06);
          }

          .lead-time-table-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr));
          }
        `}
      </style>

      <div style={styles.shell}>
        <section style={styles.hero}>
          <div style={styles.topBar}>
            <div>
              <h1 style={styles.title}>Lead-Time Dashboard</h1>
              <p style={styles.subtitle}>
                Track the highest valid lead time per item category from your Google Sheet, sorted from longest to shortest.
              </p>
            </div>

            <div style={styles.statsRow}>
              <div style={styles.statCard}>
                <p style={styles.statLabel}>Unique Categories</p>
                <p style={styles.statValue}>{items.length}</p>
              </div>
            </div>
          </div>

          <div style={styles.controls}>
            <div style={styles.searchWrap}>
              <input
                type="text"
                value={search}
                placeholder="Search by category"
                onChange={function(event) {
                  setSearch(event.target.value);
                }}
                style={styles.searchInput}
              />
            </div>

            <button
              type="button"
              onClick={function() {
                fetchLeadTimes({ forceRefresh: true });
              }}
              disabled={loading}
              style={styles.button}
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </section>

        <section style={styles.section}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Lead Time by Category</h2>
            <p style={styles.sectionMeta}>
              Showing {filteredItems.length} of {items.length} categories
            </p>
          </div>

          {loading ? (
            <div style={styles.stateCard}>Loading lead-time data...</div>
          ) : error ? (
            <div style={styles.errorCard}>{error}</div>
          ) : filteredItems.length === 0 ? (
            <div style={styles.stateCard}>
              {items.length === 0
                ? 'No valid lead-time records were found.'
                : 'No categories match your search.'}
            </div>
          ) : (
            <div className="lead-time-table-grid" style={styles.tablesGrid}>
              {tableGroups.map(function(group, groupIndex) {
                return (
                  <div
                    key={`table-${groupIndex}`}
                    style={styles.tableCard}
                  >
                    <table style={styles.table}>
                      <thead>
                        <tr>
                          <th style={styles.th}>Category</th>
                          <th style={styles.th}>Maximum Lead Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.map(function(item) {
                          return (
                            <tr key={`${groupIndex}-${item.category}`}>
                              <td style={styles.td}>{item.category}</td>
                              <td style={styles.td}>
                                <span style={styles.leadTimeBadge}>
                                  {item.leadTime} Days
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default LeadTimeDashboard;
