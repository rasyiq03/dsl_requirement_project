// Generated from grammar/ReqSpec.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";

import { BinaryLogicalContext } from "./ReqSpecParser";
import { UnaryNotContext } from "./ReqSpecParser";
import { ParensContext } from "./ReqSpecParser";
import { ComparisonContext } from "./ReqSpecParser";
import { AtomExprContext } from "./ReqSpecParser";
import { SpecificationContext } from "./ReqSpecParser";
import { SystemDeclContext } from "./ReqSpecParser";
import { FeatureDeclContext } from "./ReqSpecParser";
import { InputDeclContext } from "./ReqSpecParser";
import { OutputDeclContext } from "./ReqSpecParser";
import { PreconditionDeclContext } from "./ReqSpecParser";
import { PostconditionDeclContext } from "./ReqSpecParser";
import { RuleDeclContext } from "./ReqSpecParser";
import { ExprContext } from "./ReqSpecParser";
import { AtomContext } from "./ReqSpecParser";
import { OperatorContext } from "./ReqSpecParser";
import { LogicalOpContext } from "./ReqSpecParser";
import { IdListContext } from "./ReqSpecParser";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `ReqSpecParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export interface ReqSpecVisitor<Result> extends ParseTreeVisitor<Result> {
	/**
	 * Visit a parse tree produced by the `binaryLogical`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitBinaryLogical?: (ctx: BinaryLogicalContext) => Result;

	/**
	 * Visit a parse tree produced by the `unaryNot`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitUnaryNot?: (ctx: UnaryNotContext) => Result;

	/**
	 * Visit a parse tree produced by the `parens`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitParens?: (ctx: ParensContext) => Result;

	/**
	 * Visit a parse tree produced by the `comparison`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitComparison?: (ctx: ComparisonContext) => Result;

	/**
	 * Visit a parse tree produced by the `atomExpr`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAtomExpr?: (ctx: AtomExprContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.specification`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSpecification?: (ctx: SpecificationContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.systemDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSystemDecl?: (ctx: SystemDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.featureDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitFeatureDecl?: (ctx: FeatureDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.inputDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitInputDecl?: (ctx: InputDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.outputDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitOutputDecl?: (ctx: OutputDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.preconditionDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPreconditionDecl?: (ctx: PreconditionDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.postconditionDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPostconditionDecl?: (ctx: PostconditionDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.ruleDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitRuleDecl?: (ctx: RuleDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpr?: (ctx: ExprContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.atom`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAtom?: (ctx: AtomContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.operator`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitOperator?: (ctx: OperatorContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.logicalOp`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitLogicalOp?: (ctx: LogicalOpContext) => Result;

	/**
	 * Visit a parse tree produced by `ReqSpecParser.idList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIdList?: (ctx: IdListContext) => Result;
}

