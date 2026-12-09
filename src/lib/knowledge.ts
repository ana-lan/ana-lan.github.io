import { profile, experience, projects, skills, education, papers, awards, certifications } from '../data/site';
import { projectDetails, experienceDetails, type Detail } from '../data/details';

export type ChunkType = 'project' | 'experience' | 'skill' | 'education' | 'paper' | 'about';

export interface Chunk {
  id: string;
  title: string;
  type: ChunkType;
  url: string;
  text: string;
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const sectionText = (s: Detail['sections'][number]) =>
  [...(s.text ?? []), ...(s.list ?? []).map((i) => `- ${i}`)].join('\n');

const statsText = (d: Detail) =>
  d.stats.map((s) => `${s.value}: ${s.label}`).join('\n');

export function buildKnowledge(): Chunk[] {
  const chunks: Chunk[] = [];

  for (const p of projects) {
    const url = `/projects/${p.slug}`;

    // 1. overview
    chunks.push({
      id: `${p.slug}-overview`,
      title: `${p.name} · Overview`,
      type: 'project',
      url,
      text: [
        `${p.name} (${p.date}). Stack: ${p.stack.join(', ')}.`,
        p.line,
        ...p.bullets.map((b) => `- ${b}`),
        p.github ? `Code: ${p.github}` : '',
        p.app ? `Live demo: ${p.app}` : '',
      ].filter(Boolean).join('\n'),
    });

    const d = projectDetails[p.slug];
    if (!d) continue;

    // 2. stats
    chunks.push({
      id: `${p.slug}-stats`,
      title: `${p.name} · Key numbers`,
      type: 'project',
      url,
      text: `${p.name} key numbers:\n${statsText(d)}`,
    });

    // 3. sections
    for (const s of d.sections){
      chunks.push({
        id: `${p.slug}-${slugify(s.heading)}`,
        title: `${p.name} · ${s.heading}`,
        type: 'project',
        url,
        text: `${p.name}, ${s.heading}:\n${sectionText(s)}`,
      });
    }
  }

  for (const e of experience) {
    const url = `/experience/${e.slug}`;

    // 1. overview
    chunks.push({
      id: `${e.slug}-overview`,
      title: `${e.short} · Overview`,
      type: 'experience',
      url,
      text: [
        `${e.role} at ${e.org} (${e.date}). Stack: ${e.stack.join(', ')}.`,
        e.line,
        ...e.bullets.map((b) => `- ${b}`),
      ].join('\n'),
    });

    const d = experienceDetails[e.slug];
    if (!d) continue;

    // 2. stats
    chunks.push({
      id: `${e.slug}-stats`,
      title: `${e.short} · Key numbers`,
      type: 'experience',
      url,
      text: `${e.short} key numbers:\n${statsText(d)}`,
    });

    // 3. sections
    for (const s of d.sections) {
      chunks.push({
        id: `${e.slug}-${slugify(s.heading)}`,
        title: `${e.short} · ${s.heading}`,
        type: 'experience',
        url,
        text: `${e.short}, ${s.heading}:\n${sectionText(s)}`,
      });
    }
  }

    // skills: one chunk per group
    for (const g of skills) {
      chunks.push({
        id: `skills-${slugify(g.group)}`,
        title: `Skills · ${g.group}`,
        type: 'skill',
        url: '/#skills',
        text: `Skills, ${g.group}:\n` +
          g.items.map((s) => `- ${s.name}${s.where ? `: used in ${s.where}` : ''}`).join('\n'),
      });
    }
  
    // about
    chunks.push({
      id: 'about',
      title: 'About Anagha',
      type: 'about',
      url: '/',
      text: [
        `${profile.name}. ${profile.headline}`,
        `Status: ${profile.status}`,
        `Location: ${profile.location}`,
        `Degree: ${profile.degree}`,
        `Email: ${profile.email}`,
        `GitHub: ${profile.links.github}`,
        `LinkedIn: ${profile.links.linkedin}`,
      ].join('\n'),
    });
  
    // education: one per degree
    for (const ed of education) {
      chunks.push({
        id: `education-${slugify(ed.city)}`,
        title: `Education · ${ed.degree}`,
        type: 'education',
        url: '/#education',
        text: `${ed.degree}, ${ed.school} (${ed.city}), graduated ${ed.when}. GPA ${ed.gpa}.\nCourses: ${ed.courses}`,
      });
    }
  
    // papers
    chunks.push({
      id: 'papers',
      title: 'Publications',
      type: 'paper',
      url: '/#papers',
      text: 'Publications:\n' + papers.map((p) => `- ${p.title} (${p.venue}). ${p.url}`).join('\n'),
    });
  
    // patent
    chunks.push({
      id: 'patent',
      title: 'Patent',
      type: 'paper',
      url: '/#papers',
      text: `${awards.patent.kicker}: ${awards.patent.title}. ${awards.patent.note}.`,
    });
  
    // leetcode
    chunks.push({
      id: 'leetcode',
      title: 'LeetCode',
      type: 'about',
      url: '/#papers',
      text: `${awards.leetcode.kicker}, ${awards.leetcode.title}. ${awards.leetcode.note}. ${awards.leetcode.url}`,
    });
  
    // certifications
    chunks.push({
      id: 'certifications',
      title: 'Certifications',
      type: 'education',
      url: '/certifications',
      text: 'Certifications:\n' + certifications.map((c) => `- ${c.title} (${c.issuer})`).join('\n'),
    });

  const seen = new Set<string>();
  for (const c of chunks) {
    if (seen.has(c.id)) throw new Error(`Duplicate chunk id: ${c.id}`);
    seen.add(c.id);
  }
  return chunks;
}