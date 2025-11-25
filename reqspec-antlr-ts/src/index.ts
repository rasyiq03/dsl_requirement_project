// index.ts
import { CharStreams, CommonTokenStream } from "antlr4ts";
import { ReqSpecLexer } from "./parser/ReqSpecLexer";
import { ReqSpecParser } from "./parser/ReqSpecParser";
import { ReqSpecSemanticVisitor, SemanticError } from "./semanticVisitor";
import { ANTLRErrorListener, Recognizer, Token } from "antlr4ts";
import { readFileUtf8 } from "./utils";
import * as fs from "fs";
import * as readline from "readline";

const REQUIREMENTS_DIR = "requirements";

function ask(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) =>
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    })
  );
}

async function runValidation(filePath: string) {
  try {
    console.log(`\nValidating: ${filePath}`);

    const text = readFileUtf8(filePath);
    const input = CharStreams.fromString(text);
    const lexer = new ReqSpecLexer(input);
    const tokens = new CommonTokenStream(lexer);
    const parser = new ReqSpecParser(tokens);

    parser.addErrorListener({
      syntaxError(
        recognizer: Recognizer<any, any>,
        offendingSymbol: Token | undefined,
        line: number,
        charPositionInLine: number,
        msg: string
      ) {
        console.error(`Syntax error at ${line}:${charPositionInLine} - ${msg}`);
      }
    } as ANTLRErrorListener<Token>);

    const tree = parser.specification();
    console.log("✔ Parsing successful.");

    const visitor = new ReqSpecSemanticVisitor();
    visitor.visit(tree);
    console.log("✔ Semantic validation successful.");
    console.log(" Discovered features:", Array.from(visitor.features.keys()));
  } catch (err) {
    if (err instanceof SemanticError) {
      console.error(" Semantic validation failed:", err.message);
      return;
    }
    console.error(" Error:", err);
  }
}

async function mainMenu() {
  while (true) {
    console.log("\n Reading requirement files...");
    const files = fs.readdirSync(REQUIREMENTS_DIR).filter((f) => f.endsWith(".req"));

    if (files.length === 0) {
      console.log("Tidak ada file .req di folder requirements.");
      return;
    }

    console.log("\nDaftar File:");
    files.forEach((f, i) => console.log(`${i + 1}. ${f}`));
    console.log("0. Keluar");

    const choice = await ask("\nPilih file untuk diperiksa: ");

    if (choice === "0") {
      console.log(" Keluar dari program.");
      return;
    }

    const index = parseInt(choice) - 1;
    if (index < 0 || index >= files.length) {
      console.log("Pilihan tidak valid.");
      continue;
    }

    const selectedFile = files[index];
    await runValidation(`${REQUIREMENTS_DIR}/${selectedFile}`);
  }
}

mainMenu();
