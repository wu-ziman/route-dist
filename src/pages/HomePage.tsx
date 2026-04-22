import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';
import { getArticles } from '../data/articles';

const HomePage: React.FC = () => {
  const articles = getArticles().slice(0, 2);

  return (
    <>
      <Helmet>
        <title>首页 | 所有文章</title>
        <meta name="description" content="莎头组合｜王楚钦孙颖莎｜热爱与并肩" />
      </Helmet>
      
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>最新文章</h1>
        
        {articles.map(article => (
          <article key={article.id} className={styles.articleCard}>
            <h2><Link to={`/articles/${article.id}`}>{article.title}</Link></h2>
            <div className={styles.meta}>{article.date} · {article.author}</div>
            <p>{article.summary}...</p>
            <Link to={`/articles/${article.id}`} className={styles.readMore}>阅读全文 →</Link>
          </article>
        ))}

        {/* 👇 丞磊文章 —— 点击直接跳转到关于页面 */}
        <article className={styles.articleCard}>
          <h2>关于演员丞磊</h2>
          <div className={styles.meta}>2026-04-17 · 个人收藏</div>
          <p>丞磊，中国内地男演员，气质干净温柔，演技细腻自然，凭借多部作品收获大量喜爱。他沉稳、认真、低调努力，是一位非常有潜力的青年演员。</p>
          <Link to="/about#chenglei" className={styles.readMore}>查看介绍 →</Link>
        </article>

        <div className={styles.highlightCta}>
          <p>专注自己，好好努力～</p>
        </div>
      </div>
    </>
  );
};

export default HomePage;