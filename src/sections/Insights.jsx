import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import articles from '../data/articles';
import SectionHeading from '../components/SectionHeading';
import ArticlePreview from '../components/ArticlePreview';
import ArticleDetails from '../components/ArticleDetails';

export default function Insights() {
  const { t } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="insights" className="section-padding bg-warm-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow={t.insights.eyebrow}
          title={t.insights.heading}
          subtitle={t.insights.intro}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {articles.map((article) => (
            <ArticlePreview
              key={article.id}
              article={article}
              onRead={setSelectedArticle}
            />
          ))}
        </div>

        <ArticleDetails
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      </div>
    </section>
  );
}
