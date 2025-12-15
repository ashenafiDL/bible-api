import { t } from "elysia";

export namespace BibleModel {
	// ===== Params =====
	export const TranslationParam = t.Object({
		translation: t.String(),
	});

	export type TranslationParam = typeof TranslationParam.static;

	export const BooksParam = t.Object({
		translation: t.String(),
		book: t.String(),
		chapter: t.String(),
	});

	export type BooksParam = typeof BooksParam.static;

	// ===== Query =====
	export const VerseRangeQuery = t.Object({
		start: t.Number(),
		end: t.Optional(t.Number()),
	});

	export type VerseRangeQuery = typeof VerseRangeQuery.static;

	// ===== Responses =====
	export const TranslationItem = t.Object({
		id: t.String(),
		translation: t.String(),
	});

	export const TranslationListResponse = t.Object({
		translations: t.Array(TranslationItem),
		count: t.Number(),
	});

	export type TranslationListResponse = typeof TranslationListResponse.static;

	export const BookItem = t.Object({
		name: t.String(),
		chapters: t.Number(),
	});

	export const BookListResponse = t.Object({
		id: t.String(),
		translation: t.String(),
		books: t.Array(BookItem),
		count: t.Number(),
	});

	export type BookListResponse = typeof BookListResponse.static;

	export const VerseItem = t.Object({
		verse: t.Number(),
		text: t.String(),
	});

	export const VerseRangeResponse = t.Object({
		translation: t.String(),
		book: t.String(),
		chapter: t.Number(),
		verses: t.Array(VerseItem),
	});

	export type VerseRangeResponse = typeof VerseRangeResponse.static;

	// ===== Errors =====
	export const NotFound = t.Literal("not found");
	export type NotFound = typeof NotFound.static;

	export const InvalidRange = t.Literal("invalid verse range");
	export type InvalidRange = typeof InvalidRange.static;
}
