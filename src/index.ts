type Direction = 'ASC' | 'DESC';

/** The result of a comparison when the first item belongs before the second one. */
const BEFORE = -1;

/**
 * Reads the value to compare, with strings in upper case, so the comparison ignores the case.
 *
 * @param item - The object to read from.
 * @param keys - The path to the property.
 * @returns The value at the path.
 */
function getComparable(item: unknown, keys: readonly string[]): number | string {
	let value = item;
	for (const key of keys) {
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- The caller vouches for the path.
		value = (value as Readonly<Record<string, unknown>>)[key];
	}

	// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- Any type can arrive here; `<` and `>` compare it by the rules of JavaScript.
	return typeof value === 'string' ? value.toUpperCase() : (value as number);
}

/**
 * Sorts an array by a specified key, in ascending or descending order.
 *
 * @example
 *   ARRAY.sort(byKey('KEY'))
 * @example
 *   ARRAY.toSorted(byKey('KEY.NESTED_KEY.NESTED_KEY'))
 * @example
 *   ARRAY.toSorted(byKey('KEY', 'desc'))
 * @param key - The key or path to the property to sort by, using dot notation (e.g. "name.first").
 * @param direction - The sort direction, either "ASC" for ascending or "DESC" for descending.
 *                    Defaults to "ASC".
 * @returns A comparison function that can be used to sort an array.
 */
export default function byKey(
	key: string,
	direction: Direction = 'ASC',
	// oxlint-disable-next-line typescript/no-explicit-any, typescript/explicit-module-boundary-types -- The published signature: it accepts objects of every type.
): (a: any, b: any) => number {
	const keys = key.split('.');

	return (a: unknown, b: unknown) => {
		const valueA = getComparable(a, keys);
		const valueB = getComparable(b, keys);

		let comparison = 0;
		if (valueA > valueB) {
			comparison = 1;
		} else if (valueA < valueB) {
			comparison = BEFORE;
		}

		return direction === 'ASC' ? comparison : -comparison;
	};
}
