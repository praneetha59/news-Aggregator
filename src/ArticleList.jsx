import React, { memo, useMemo, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric'
});

const ArticleItem = memo(({ article }) => {
  const formattedDate = useMemo(() => {
    return dateFormatter.format(new Date(article.time * 1000));
  }, [article.time]);

  return (
    <div 
      className="article-item" 
      data-testid="article-item"
    >
      <h3><a href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a></h3>
      <p>Score: {article.score} | By: {article.by} | Time: {formattedDate}</p>
    </div>
  );
});

const ArticleList = ({ articles }) => {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: articles.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 100, // estimated height of item
    overscan: 5,
  });

  return (
    <div 
      ref={parentRef} 
      data-testid="article-list"
      style={{
        height: '600px',
        overflow: 'auto',
      }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {virtualizer.getVirtualItems().map((virtualRow) => {
          const article = articles[virtualRow.index];
          return (
            <div
              key={article.id}
              ref={virtualizer.measureElement}
              data-index={virtualRow.index}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <ArticleItem article={article} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ArticleList;
