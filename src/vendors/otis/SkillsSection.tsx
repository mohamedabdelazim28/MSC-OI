const defaultHtml = '';

export type SkillsSectionProps = {
  html?: string;
};

export function SkillsSection({html = defaultHtml}: SkillsSectionProps) {
  return <section className="skills" dangerouslySetInnerHTML={{__html: html}} />;
}

export default SkillsSection;
