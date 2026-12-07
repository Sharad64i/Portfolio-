import Section from './Section.jsx';

export default function GitHubActivity({ activity, profileUrl }) {
  return (
    <Section id="github-activity" title="GitHub activity">
      <div className="activity-panel">
        <div className="activity-panel__content">
          <div className="activity-panel__heading">
            <p className="activity-panel__eyebrow">ACTIVITY SNAPSHOT</p>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer">GitHub profile ↗</a>
          </div>
          <p className="activity-panel__count"><strong>{activity.contributions}</strong> contributions in the last year</p>
          <h3>Recent activity</h3>
          <ul className="activity-panel__list">
            {activity.recent.map((item) => (
              <li key={`${item.action}-${item.repository}`}>
                <span>{item.action}</span> <strong>{item.repository}</strong>
                {item.branch && <> · <span>{item.branch}</span></>}
                {item.note && <small>{item.note}</small>}
              </li>
            ))}
          </ul>
          <div className="activity-panel__writing">
            <h3>Writing</h3>
            <p>{activity.writing}</p>
          </div>
        </div>
        <a className="activity-panel__snapshot" href={activity.image} target="_blank" rel="noopener noreferrer" aria-label="Open full GitHub activity snapshot">
          <img src={activity.image} alt="GitHub contribution graph, recent activity, and writing status" loading="lazy" />
          <span>Open snapshot ↗</span>
        </a>
      </div>
    </Section>
  );
}
