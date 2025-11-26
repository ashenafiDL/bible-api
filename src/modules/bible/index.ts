import { Elysia, t } from "elysia";
import { loadBibleData } from "../../core/loader";

const sources = loadBibleData();

export const bibleModule = new Elysia({ prefix: "/bible" })
	.state(sources)
	// Get all translations
	.get("/translations", ({ store }) => {
		const translations = Object.keys(store);
		return {
			translations: translations.map((key: string) => ({
				id: key,
				translation: store[key].translation,
			})),
			count: translations.length,
		};
	})
	// Get list of book names in a translation
	.get(
		"/:translation/books",
		({ store, params }) => {
			const translation = store[params.translation];
			if (!translation) {
				return {
					message: "Translation not found",
					error: true,
				};
			}

			return {
				id: params.translation,
				translation: translation.translation,
				books: translation.books.map((book) => ({
					name: book.name,
					chapters: book.chapters.length,
				})),
				count: translation.books.length,
			};
		},
		{
			params: t.Object({
				translation: t.String(),
			}),
		},
	);
