export default function ProjectCard({ project }) {
  const { id, title, category, description, details, image, links, type, thumbnail, technologies } = project;

  return (
    <article className="project-card" id={id} aria-labelledby={id + '-title'}>
      {thumbnail && (
        <img className="project-thumbnail" src={thumbnail} alt="" width="840" height="192" loading="lazy" decoding="async" />
      )}
      {category && <p className="label">{category}</p>}
      <h3 id={id + '-title'}>{title}</h3>
      {type && <p className="project-type">{type}</p>}
      <p>{description}</p>
      {technologies?.length > 0 && (
        <ul className="technology-list" role="list" aria-label="Technologies">
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      )}
      {(details || image) && (
        <details className="project-details">
          <summary>About {title}</summary>
          {details && <p>{details}</p>}
          {image && <img {...image} loading="lazy" decoding="async" />}
        </details>
      )}
      {links?.length > 0 && (
        <ul className="project-links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}{thumbnail && <span className="sr-only"> — {title}</span>}</a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
