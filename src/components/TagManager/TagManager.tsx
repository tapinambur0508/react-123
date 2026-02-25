import { useState } from "react";

const TAGS = [
  "Apple",
  "Microsoft",
  "Microsemi",
  "MetaBank",
  "Meta",
  "Netflix",
  "Google",
  "Nvidia",
];

function TagManager() {
  const [tags, setTags] = useState<string[]>(TAGS);
  const [search, setSearch] = useState<string>("");

  const handleTagRemove = (tagName: string) => {
    setTags((prevTags) => prevTags.filter((tag) => tag !== tagName));
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const filteredTags = tags.filter((tag) =>
    tag.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section>
      <div>
        <input
          placeholder="Search"
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      {filteredTags.map((tag) => (
        <span key={tag}>
          {tag} <button onClick={() => handleTagRemove(tag)}>X</button>
        </span>
      ))}
    </section>
  );
}

export default TagManager;
