/** UI text per language (src/lib/dictionaries/*.json); content text comes from KadoCMS. */
import en from '#lib/dictionaries/en.json';
import id from '#lib/dictionaries/id.json';
import ja from '#lib/dictionaries/ja.json';
import { format } from '#lib/utils/i18n.js';
import type { Dictionary, FilterLabels, Locale } from '#lib/types/index.js';

// id and ja must have every key English has: a missing one fails the type check.
const dictionaries: Record<Locale, Dictionary> = { en, id, ja };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

/** The search and filter text for a list of projects or posts. */
export function filterLabels(dict: Dictionary, kind: 'project' | 'post'): FilterLabels {
	const f = dict.filter;
	const noun = kind === 'project' ? f.projects : f.posts;
	return {
		search: format(f.search, { noun }),
		clearSearch: f.clearSearch,
		all: f.all,
		more: f.more,
		less: f.less,
		count: f.count,
		countOf: f.countOf,
		noMatch: format(f.noMatch, { noun }),
		clear: f.clear,
		group: f.group,
		noun,
		nounOne: kind === 'project' ? f.project : f.post
	};
}
