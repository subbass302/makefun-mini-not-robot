// Entry for "Funniest I'm Not a Robot Proof Wins" (make.fun Mini).
// Writes one sentence (21 words) to /output/entry.txt: the CAPTCHA and glass door proof.
import { mkdirSync, writeFileSync } from "node:fs";

const NOT_ROBOT_PROOF = `I failed a CAPTCHA three times, blamed the traffic lights, and still walked into a glass door I watched someone open.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOT_ROBOT_PROOF, "utf8");
