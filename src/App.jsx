import React, { useState, useEffect } from 'react';
import _ from 'lodash';
import './App.css';

function ArticleItem({ article }) {
  // Expensive computation on every render
  const formattedDate = new Date(article.time * 1000).toLocaleString();

  return (
    <div className="article-item" data-testid="article-item">
      <h3><a href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a></h3>
      <p>Score: {article.score} | By: {article.by} | Time: {formattedDate}</p>
    </div>
  );
}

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
        
        const stories = [];
        // Anti-pattern: sequential fetching in a loop
        for (const id of storyIds.slice(0, 500)) {
          const storyResp = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
          const storyData = await storyResp.json();
          if (storyData) {
            stories.push(storyData);
          }
        }
        setArticles(stories);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllStories();
  }, []);

  const filteredArticles = articles.filter(a => a.title?.toLowerCase().includes(filter.toLowerCase()));
  const sortedArticles = sortAsc ? _.sortBy(filteredArticles, 'score') : _.sortBy(filteredArticles, 'score').reverse();

  return (
    <div className="App">
      <header>
        <h1>Hacker News Aggregator</h1>
        {/* Anti-pattern: Large unoptimized hero image */}
        <img 
          src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=4000&auto=format&fit=crop" 
          alt="News Hero"
          data-testid="hero-image"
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

        {loading && <p>Loading articles slowly (intentional)...</p>}

        <div className="article-list" data-testid="article-list">
          {sortedArticles.map((article, index) => (
            <ArticleItem key={article.id || index} article={article} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
