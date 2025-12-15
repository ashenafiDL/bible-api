import { Elysia } from "elysia";
import { loadBibleData } from "../../core/loader";
import { BibleModel } from "./model";
import { getVersesByRange, listBooks, listTranslations } from "./service";

const sources = loadBibleData();

export const bibleModule = new Elysia({ prefix: "/bible" })
	.state(sources)
	// Get all translations
	.get("/translations", ({ store }) => listTranslations(store), {
		response: {
			200: BibleModel.TranslationListResponse,
		},
	})

	// Get list of book names in a translation
	.get(
		"/:translation/books",
		({ store, params }) => listBooks(store, params.translation),
		{
			params: BibleModel.TranslationParam,
			response: {
				200: BibleModel.BookListResponse,
				404: BibleModel.NotFound,
			},
		},
	)

	// Get verses from a specific chapter in a book
	.get(
		"/:translation/:book/:chapter/verses",
		({ store, params, query }) =>
			getVersesByRange(store, {
				translation: params.translation,
				book: params.book,
				chapter: params.chapter,
				start: query.start,
				end: query.end,
			}),
		{
			params: BibleModel.BooksParam,
			query: BibleModel.VerseRangeQuery,
			response: {
				200: BibleModel.VerseRangeResponse,
				400: BibleModel.InvalidRange,
				404: BibleModel.NotFound,
			},
		},
	);
