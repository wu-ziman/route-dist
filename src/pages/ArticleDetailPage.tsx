import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';
import { getArticles } from '../data/articles';

const ArticleDetailPage: React.FC = () => {
  const { id } = useParams();
  const articles = getArticles();
  const article = articles.find(a => a.id === Number(id));

  if (!article) {
    return (
      <div className={styles.page}>
        <h1>文章不存在</h1>
        <Link to="/">返回首页</Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{article.title}</title>
      </Helmet>

      <div className={styles.page}>
        <h1 className={styles.pageTitle}>{article.title}</h1>
        <p className={styles.meta}>{article.date} | {article.author}</p>

        {article.contentSections.map((sec, idx) => (
          <div key={idx} className={styles.section}>
            <h3>{sec.title}</h3>
            <p>{sec.text}</p>
          </div>
        ))}

        <br/>
        <Link to="/articles">← 返回文章列表</Link>
      </div>
    </>
  );
};

export default ArticleDetailPage;