/**
 * Glossary terms derived from the content model.
 * Can be extended with explicit definitions; here we use topic/subtopic titles + short descriptions.
 */

import { topics } from './topics';

export interface GlossaryTerm {
  term: string;
  definition: string;
  topicSlug: string;
  topicTitle: string;
  subtopicId?: string;
}

export function getGlossaryTerms(): GlossaryTerm[] {
  const terms: GlossaryTerm[] = [];
  for (const topic of topics) {
    terms.push({
      term: topic.title,
      definition: topic.shortDescription,
      topicSlug: topic.slug,
      topicTitle: topic.title,
    });
    for (const st of topic.subtopics) {
      terms.push({
        term: st.title,
        definition: st.whatItIs?.[0] ?? topic.shortDescription,
        topicSlug: topic.slug,
        topicTitle: topic.title,
        subtopicId: st.id,
      });
    }
  }
  return terms.sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
}
