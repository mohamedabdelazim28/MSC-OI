import './ComponentDemoShell.css';

export default function ComponentDemoShell({ title, description, children }) {
  return (
    <main className="component-demo-shell">
      <div className="component-demo-heading">
        <p className="sm">Component Demo</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="component-demo-body">{children}</div>
    </main>
  );
}
