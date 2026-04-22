import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';
import { getArticles } from '../data/articles';
import shatouVideo from '../assets/shatou.mp4'; // 👈 只加了这一行

const ArticlesPage: React.FC = () => {
  const articles = getArticles();

  return (
    <>
      <Helmet>
        <title>莎头星球</title>
        <meta name="description" content="全部技术文章列表，涵盖JavaScript、CSS、React等主题。" />
      </Helmet>

      <div className={styles.page}>
        <h1 className={styles.pageTitle}>莎头文章合集</h1>
        
        {articles.map(article => (
          <article key={article.id} className={styles.articleCard}>
            <h2><Link to={`/articles/${article.id}`}>{article.title}</Link></h2>
            <div className={styles.meta}>{article.date} · {article.author}</div>
            <p>{article.summary || article.contentSections[0]?.text.substring(0, 120)}</p>
            <Link to={`/articles/${article.id}`} className={styles.readMore}>阅读全文</Link>
          </article>
        ))}

        {/* ====================== 莎头视频 ====================== */}
        <div style={{ marginTop: "40px" }}>
          <h3 style={{ marginBottom: "15px", fontSize: "18px" }}>🎬 莎头介绍混剪</h3>
          <video
            controls
            muted
            loop
            playsInline
            style={{
              width: "100%",
              borderRadius: "10px",
              backgroundColor: "#000",
            }}
          >
            <source src={shatouVideo} type="video/mp4" />
            您的浏览器不支持视频播放
          </video>
        </div>
        {/* ======================================================= */}

      </div>

      <div className={styles.highlightCta}>
          <p>🏓 莎头所向披靡，永远并肩前行～</p>
      </div>
    </>
  );
};

export default ArticlesPage;