import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

export interface Verse {
	verse: number;
	text: string;
}

export interface Chapter {
	chapter: number;
	verses: Verse[];
}

export interface Book {
	name: string;
	chapters: Chapter[];
}

export interface Bible {
	translation: string;
	books: Book[];
}

export interface BibleSources {
	[id: string]: Bible;
}

let sources: BibleSources;

export function loadBibleData(): BibleSources {
	const dataDir = path.join(process.cwd(), "data");

	const files = readdirSync(dataDir).filter((f) =>
		f.toLowerCase().endsWith(".json"),
	);

	const loaded: BibleSources = {};

	for (const file of files) {
		const filepath = path.join(dataDir, file);
		const raw = readFileSync(filepath, "utf-8");

		try {
			const json = JSON.parse(raw);
			const key = file.replace(".json", "").toLowerCase();

			loaded[key] = {
				translation: json.translation || key,
				books: json.books || [],
			};
		} catch (err) {
			console.error(`❌ Failed to parse ${file}:`, err);
		}
	}

	console.log(`Loaded ${Object.keys(loaded).length} translations`);

	sources = loaded;
	return sources;
}
