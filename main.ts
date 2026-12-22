// A confession from the smallest tenant of the bedroom.
import { mkdirSync, writeFileSync } from "node:fs";

type Confession = { text: string; ceiling: number };

const confession: Confession = {
  text: "3:07 a.m., behind your bedroom curtain — bit your left ankle twice; five stars, would dine again.",
  ceiling: 100,
};

if ([...confession.text].length > confession.ceiling) {
  throw new Error("the mosquito talked too long");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession.text + "\n", { encoding: "utf8" });
console.log(confession.text);
