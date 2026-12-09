import topicRegistry from '../../topics.json' with { type: 'json' };
import questionTypeById from './questionTypes.json' with { type: 'json' };

export const QUESTION_TYPES = ['theoretical', 'practical'];
export const QUESTION_MODES = ['mixed', ...QUESTION_TYPES];

// Canonical topic registry: stable slugs and display labels come from
// javascript_test_game/topics.json. Filters never accept free-text topics.
export const QUESTION_TOPIC_REGISTRY = topicRegistry;
export const QUESTION_TOPICS = topicRegistry.map((topic) => topic.slug);
export const QUESTION_TOPIC_BY_SLUG = Object.fromEntries(
  topicRegistry.map((topic) => [topic.slug, topic]),
);
export const QUESTION_TOPICS_BY_ID = {};

for (const topic of topicRegistry) {
  for (const id of topic.questionIds ?? []) {
    const key = String(id);
    QUESTION_TOPICS_BY_ID[key] ??= [];
    QUESTION_TOPICS_BY_ID[key].push(topic.slug);
  }
}

const validTopicSlugs = new Set(QUESTION_TOPICS);

// At most three distinct slugs per question, whatever the source.
const normalizeTopicSlugs = (slugs) => [...new Set(slugs)].slice(0, 3);

// Shared by all languages. Content ids, option order and answers stay aligned;
// only the questions themselves are translated. Topic slugs are language-neutral.
//
// Generated data: questionTypes.json holds the theoretical/practical type of
// every question id. It is produced by scripts/generate-question-types.mjs
// from the standalone question bank plus the game-only ids 1-30, and it is
// committed so the game stays self-contained. scripts/verify.mjs fails the
// build when an id is missing here, so no question can ship without a type.
export const QUESTION_TYPE_BY_ID = questionTypeById;

export function questionType(question) {
  if (QUESTION_TYPES.includes(question?.type)) return question.type;

  const type = QUESTION_TYPE_BY_ID[question?.id] ?? QUESTION_TYPE_BY_ID[String(question?.id)];
  if (!type) {
    throw new Error(
      `No question type for question id ${question?.id}. Add it to src/data/questionTypes.json ` +
        '(regenerate with scripts/generate-question-types.mjs).',
    );
  }
  return type;
}

export function questionTopicSlugs(question) {
  if (Array.isArray(question.topics)) {
    const validTopics = question.topics.filter((topic) => validTopicSlugs.has(topic));
    if (validTopics.length > 0) return normalizeTopicSlugs(validTopics);
  }
  if (validTopicSlugs.has(question.topic)) return [question.topic]; // legacy in-memory input
  const registryTopics =
    QUESTION_TOPICS_BY_ID[question.id] ?? QUESTION_TOPICS_BY_ID[String(question.id)] ?? [];
  return normalizeTopicSlugs(registryTopics);
}

export function questionTopicLabel(slug, language = 'en') {
  const topic = QUESTION_TOPIC_BY_SLUG[slug];
  if (!topic) return null;
  return topic.labels?.[language] ?? topic.label ?? slug;
}

export function questionTopicLabels(question, language = 'en') {
  return questionTopicSlugs(question)
    .map((slug) => questionTopicLabel(slug, language))
    .filter(Boolean);
}

export function questionsForMode(questions, mode, selectedTopics = []) {
  const typeFiltered =
    mode === 'mixed' ? questions : questions.filter((question) => questionType(question) === mode);
  if (selectedTopics.length === 0) return typeFiltered;

  // Registry slugs only; callers cannot inject arbitrary topic strings.
  const selected = [...new Set(selectedTopics)];
  if (!selected.every((topic) => validTopicSlugs.has(topic))) return [];

  return typeFiltered.filter((question) => {
    const questionTopics = new Set(questionTopicSlugs(question));
    return selected.some((topic) => questionTopics.has(topic));
  });
}
