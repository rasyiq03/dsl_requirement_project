import { AbstractParseTreeVisitor } from "antlr4ts/tree/AbstractParseTreeVisitor";
import {
  ReqSpecVisitor
} from "./parser/ReqSpecVisitor";

import {
  SystemDeclContext,
  FeatureDeclContext,
  InputDeclContext,
  OutputDeclContext,
  ExprContext
} from "./parser/ReqSpecParser";

export class SemanticError extends Error {}

type FeatureInfo = {
  name: string;
  inputs: Set<string>;
  outputs: Set<string>;
  rules: string[];
};

export class ReqSpecSemanticVisitor
  extends AbstractParseTreeVisitor<void>
  implements ReqSpecVisitor<void>
{
  features = new Map<string, FeatureInfo>();

  protected defaultResult() {
    return;
  }

  visitSystemDecl(ctx: SystemDeclContext) {
    const features = ctx.featureDecl();
    if (!features || features.length === 0) {
      throw new SemanticError(
        "Kesalahan Semantik: Sistem harus memiliki setidaknya satu fitur."
      );
    }

    features.forEach((f) => this.visitFeatureDecl(f));
    return;
  }

  visitFeatureDecl(ctx: FeatureDeclContext) {
    const name = ctx.ID().text;

    // Cek nama fitur duplikat
    if (this.features.has(name)) {
      throw new SemanticError(
        `Kesalahan Semantik: Nama fitur '${name}' sudah digunakan.`
      );
    }

    const info: FeatureInfo = {
      name,
      inputs: new Set(),
      outputs: new Set(),
      rules: []
    };

    // ----------------------------------
    // INPUT
    // ----------------------------------
    ctx.inputDecl().forEach((idc: InputDeclContext) => {
      idc.idList()
        .ID()
        .forEach((id) => info.inputs.add(id.text));
    });

    // ----------------------------------
    // OUTPUT
    // ----------------------------------
    if (ctx.outputDecl().length === 0) {
      throw new SemanticError(
        `Kesalahan Semantik: Fitur '${name}' harus mendeklarasikan minimal satu output.`
      );
    }

    ctx.outputDecl().forEach((odc: OutputDeclContext) => {
      odc.idList()
        .ID()
        .forEach((id) => info.outputs.add(id.text));
    });

    // ----------------------------------
    // RULES
    // ----------------------------------
    ctx.ruleDecl().forEach((r) => {
      info.rules.push(r.expr().text);
    });

    // ----------------------------------
    // VALIDASI IDENTIFIER DI PRE/POSTCONDITION
    // ----------------------------------
    const checkExprIds = (e: ExprContext | undefined) => {
      if (!e) return;

      const ids = this.collectIds(e);
      ids.forEach((id) => {
        if (!info.inputs.has(id) && !info.outputs.has(id)) {
          throw new SemanticError(
            `Kesalahan Semantik: Identifier '${id}' tidak dikenali dalam fitur '${name}'. Identifier harus didefinisikan sebagai input atau output.`
          );
        }
      });
    };

    ctx.preconditionDecl().forEach((p) => checkExprIds(p.expr()));
    ctx.postconditionDecl().forEach((p) => checkExprIds(p.expr()));

    this.features.set(name, info);
    return;
  }

  // ---------------------------------------------------------
  // Mengumpulkan semua identifier dari ekspresi (rekursif)
  // ---------------------------------------------------------
  collectIds(ctx: any): Set<string> {
    const ids = new Set<string>();
    if (!ctx) return ids;

    // Jika node punya ID()
    if (typeof ctx.ID === "function") {
      const node = ctx.ID();
      if (Array.isArray(node)) {
        node.forEach((t: any) => ids.add(t.text));
      } else if (node?.text) {
        ids.add(node.text);
      }
    }

    // Traverse children
    if (ctx.children) {
      ctx.children.forEach((child: any) => {
        const sub = this.collectIds(child);
        sub.forEach((v) => ids.add(v));
      });
    }

    return ids;
  }
}
