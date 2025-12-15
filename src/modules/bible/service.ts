import { status } from "elysia";
import type { BibleSources, Book } from "../../core/loader";
import type { BibleModel } from "./model";

export const listTranslations = (
	sources: BibleSources,
): BibleModel.TranslationListResponse => {
	const keys = Object.keys(sources);

	return {
		translations: keys.map((key) => ({
			id: key,
			translation: sources[key].translation,
		})),
		count: keys.length,
	};
};

export const listBooks = (
	sources: BibleSources,
	translation: string,
): BibleModel.BookListResponse => {
	const source = sources[translation.toLowerCase()];
	if (!source) throw status(404, "not found" satisfies BibleModel.NotFound);

	return {
		id: translation,
		translation: source.translation,
		books: source.books.map((b: Book) => ({
			name: b.name,
			chapters: b.chapters.length,
		})),
		count: source.books.length,
	};
};

export const getVersesByRange = (
	sources: BibleSources,
	params: {
		translation: string;
		book: string;
		chapter: string;
		start: number;
		end?: number;
	},
): BibleModel.VerseRangeResponse => {
	const { translation, book, chapter, start } = params;
	const end = params.end ?? start;

	const source = sources[translation.toLowerCase()];
	if (!source) throw status(404, "not found" satisfies BibleModel.NotFound);

	const bookData = source.books.find(
		(b: Book) => b.name.toLowerCase() === book.toLowerCase(),
	);
	if (!bookData) throw status(404, "not found" satisfies BibleModel.NotFound);

	const chapterIndex = Number(chapter) - 1;
	const selectedChapter = bookData.chapters?.[chapterIndex];
	if (!selectedChapter)
		throw status(404, "not found" satisfies BibleModel.NotFound);

	const startIndex = start - 1;
	const endIndex = end - 1;

	if (
		startIndex < 0 ||
		endIndex >= selectedChapter.verses.length ||
		startIndex > endIndex
	)
		throw status(400, "invalid verse range" satisfies BibleModel.InvalidRange);

	return {
		translation,
		book: bookData.name,
		chapter: Number(chapter),
		verses: selectedChapter.verses.slice(startIndex, endIndex + 1),
	};
};
