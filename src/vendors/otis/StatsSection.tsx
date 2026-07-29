const defaultHtml = "<div class=\"stats-row\">\n          <div class=\"stats-col stats-header\">\n            <h1>I don’t love numbers, but they love me</h1>\n            <p>Some slightly unhinged stats from the Otis-verse</p>\n          </div>\n          <div class=\"stats-col stats-item-1\">\n            <h1>32</h1>\n            <p>\n              Design projects that made me shout “this is the one” (every time)\n            </p>\n          </div>\n        </div>\n        <div class=\"stats-row\">\n          <div class=\"stats-col stats-item-2\">\n            <h1>100%</h1>\n            <p>Remote, independent, and allergic to open-plan offices</p>\n          </div>\n          <div class=\"stats-col stats-item-3\">\n            <h1>30+</h1>\n            <p>Clients who said “wow” — or at least made the face</p>\n          </div>\n        </div>";

export type StatsSectionProps = {
  html?: string;
};

export function StatsSection({ html = defaultHtml }: StatsSectionProps) {
  return <section className="stats" dangerouslySetInnerHTML={{ __html: html }} />;
}

export default StatsSection;
