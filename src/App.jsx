import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import sortBy from 'lodash/sortBy';
import './App.css';

// Code splitting
const ArticleList = lazy(() => import('./ArticleList'));

function App() {
  const [articles, setArticles] = useState([]);
  const [filter, setFilter] = useState('');
  const [sortAsc, setSortAsc] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAllStories = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
        const storyIds = await response.json();
        
        // Optimization: Parallel fetch with Promise.all
        const fetchPromises = storyIds.slice(0, 500).map(id => 
          fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(res => res.json())
        );
        
        const storiesData = await Promise.all(fetchPromises);
        setArticles(storiesData.filter(Boolean));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllStories();
  }, []);

  const filteredArticles = useMemo(() => {
    return articles.filter(a => a.title?.toLowerCase().includes(filter.toLowerCase()));
  }, [articles, filter]);

  const sortedArticles = useMemo(() => {
    const sorted = sortBy(filteredArticles, 'score');
    return sortAsc ? sorted : sorted.reverse();
  }, [filteredArticles, sortAsc]);

  return (
    <div className="App">
      <header>
        <h1>Hacker News Aggregator</h1>
        {/* Optimized Hero Image */}
        <img 
          src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop" 
          srcSet="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=600&auto=format&fit=crop 600w,
                  https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop 1200w"
          sizes="(max-width: 600px) 100vw, 1200px"
          alt="News Hero"
          data-testid="hero-image"
          width="1200"
          height="800"
          loading="eager"
        />
      </header>
      
      <main>
        <div className="controls">
          <input 
            type="text" 
            placeholder="Filter by title..." 
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
          <button onClick={() => setSortAsc(!sortAsc)}>
            Sort by Score {sortAsc ? '(Asc)' : '(Desc)'}
          </button>
        </div>

        {loading && <p>Loading articles quickly (parallelized)...</p>}

        <Suspense fallback={<div>Loading Article List...</div>}>
          <ArticleList articles={sortedArticles} />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
