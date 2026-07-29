const defaultHtml = '';

export type SkillsSectionProps = {
  html?: string;
};

export function SkillsSection({html = defaultHtml}: SkillsSectionProps) {
  return <section className="about-skills" dangerouslySetInnerHTML={{__html: html}} />;
}

export default SkillsSection;
