#!/usr/bin/env node
import * as u from "../../lib/index.mjs";

const input = u.inputNumList();

const sortedKeys = Array.from(
	input
		.reduce((map, currentNumber) => {
			if (!map.has(currentNumber)) map.set(currentNumber, 0);
			map.set(currentNumber, map.get(currentNumber) + 1);
			return map;
		}, new Map())
		.entries(),
)
	.sort(([, a], [, b]) => a - b)
	.map(([k]) => k);

const answer1 = sortedKeys.slice(-3).reduce(u.product);
const answer2 = sortedKeys.slice(0, 3).reduce(u.product);

console.log(`Answer 1: ${answer1}`);
console.log(`Answer 2: ${answer2}`);
