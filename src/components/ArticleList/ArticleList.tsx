import type { Article } from "../../types/article";

interface ArticleListProps {
  articles: Article[];
}

function ArticleList({ articles }: ArticleListProps) {
  return (
    <ul>
      {articles.map(({ story_id, title, url }) => (
        <li key={story_id}>
          <a href={url}>{title}</a>
        </li>
      ))}
    </ul>
  );
}

export default ArticleList;
